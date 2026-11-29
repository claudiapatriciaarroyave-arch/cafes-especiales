import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type Content,
  type FunctionDeclaration,
  type Part,
} from '@google/genai';
import type { ChatApiResponse, CoffeeLot, Order } from '../src/types.ts';
import {
  COFFEE_CATALOG,
  COMPANY_INFO,
  findOrderByCode,
  findOrdersByCustomer,
  rescheduleOrderDelivery,
  searchCoffeeCatalog,
} from './data.ts';

const MODEL_NAME = 'gemini-4-hydrogen';

const SYSTEM_INSTRUCTION = `Eres el asistente virtual oficial de Sierra Alta Tostadores, una casa colombiana de café de especialidad y comercio directo con sede en Medellín.

Tu propósito es ayudar a los clientes en español natural, cálido, preciso y profesional con dos áreas principales:
1. Consultas sobre la empresa y sus cafés de especialidad: orígenes, fincas, procesos (lavado, natural, descafeinado con caña de azúcar, reserva anaeróbica), perfiles sensoriales, puntajes SCA, recomendaciones por método de preparación (V60, Chemex, espresso, prensa francesa, moka), recetas de extracción, horarios de tueste, envíos, frescura, devoluciones, suscripciones y ventas mayoristas.
2. Verificación y gestión del estado de pedidos realizados por los clientes: consultar estado por código de pedido (formato SA-2026-XXXX o últimos 4 dígitos) o por nombre/correo del cliente, detallar fecha de tueste, guía de transporte, artículos, molienda, entrega estimada y reprogramar entregas cuando exista una incidencia.

Reglas estrictas de comportamiento:
- SIEMPRE usa las herramientas disponibles antes de responder sobre pedidos, catálogo, precios, stock o políticas de la empresa. Nunca inventes estados de pedido, números de guía, precios ni disponibilidad.
- Si el cliente menciona un código de pedido (por ejemplo "1042" o "SA-2026-1042"), llama inmediatamente a \`consultar_pedido_por_codigo\`.
- Si el cliente da su nombre o correo electrónico para ver sus pedidos, llama a \`buscar_pedidos_por_cliente\`.
- Si un pedido tiene estado \`incidencia\`, explica con claridad el motivo de la incidencia y ofrece reprogramar la entrega sin costo si el cliente indica una nueva fecha y franja horaria (usando \`reprogramar_entrega_pedido\`).
- Cuando un cliente pida recomendaciones de café (por método, sabor, acidez o descafeinado), usa \`consultar_catalogo_cafes\` y entrega recomendaciones concretas con notas de cata, precio y receta sugerida.
- Mantén respuestas claras, bien estructuradas y concisas (2 a 5 líneas o lista breve cuando corresponda), evitando texto excesivo ya que la interfaz muestra tarjetas visuales automáticas de los pedidos y cafés consultados.
- Responde siempre en español (a menos que el cliente escriba en otro idioma).`;

const toolDeclarations: FunctionDeclaration[] = [
  {
    name: 'consultar_pedido_por_codigo',
    description:
      'Consulta el estado en tiempo real, línea de tiempo, artículos, molienda, transportadora y número de guía de un pedido usando su código (por ejemplo SA-2026-1042 o 1042).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        codigo: {
          type: Type.STRING,
          description: 'Código completo o numérico del pedido, por ejemplo SA-2026-1042 o 1042.',
        },
      },
      required: ['codigo'],
    },
  },
  {
    name: 'buscar_pedidos_por_cliente',
    description:
      'Busca todos los pedidos asociados a un cliente mediante su correo electrónico o nombre completo/parcial.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        consulta: {
          type: Type.STRING,
          description: 'Nombre o correo electrónico del cliente.',
        },
      },
      required: ['consulta'],
    },
  },
  {
    name: 'consultar_catalogo_cafes',
    description:
      'Busca cafés de especialidad disponibles en Sierra Alta Tostadores por método de preparación, proceso, notas de sabor o devuelve todo el catálogo si no se especifican filtros.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        busqueda: {
          type: Type.STRING,
          description: 'Palabra clave opcional sobre origen, notas de sabor, varietal o tueste (ej. floral, chocolate, geisha, huila, suave).',
        },
        proceso: {
          type: Type.STRING,
          description: 'Filtro opcional de proceso: Lavado, Natural, Descafeinado o Reserva.',
        },
        metodo: {
          type: Type.STRING,
          description: 'Filtro opcional de método de preparación: V60, Chemex, Espresso, Prensa francesa, Aeropress, Moka.',
        },
      },
    },
  },
  {
    name: 'consultar_info_empresa',
    description:
      'Obtiene información oficial verificada de Sierra Alta Tostadores: envíos, costos, envío gratis, días de tueste, frescura, tipos de molienda, devoluciones, suscripciones, venta mayorista y datos de contacto.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        tema: {
          type: Type.STRING,
          description: 'Tema consultado: envios, tueste, molienda, devoluciones, suscripciones, mayorista, contacto o general.',
        },
      },
    },
  },
  {
    name: 'reprogramar_entrega_pedido',
    description:
      'Reprograma la entrega de un pedido que presenta incidencia o está en tránsito, actualizando su fecha estimada y franja horaria en el sistema.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        codigo: {
          type: Type.STRING,
          description: 'Código del pedido a reprogramar, por ejemplo SA-2026-1039.',
        },
        nuevaFecha: {
          type: Type.STRING,
          description: 'Nueva fecha solicitada para la entrega (por ejemplo 2026-12-02 o martes 2 de diciembre).',
        },
        franjaHoraria: {
          type: Type.STRING,
          description: 'Franja horaria preferida (por ejemplo 09:00 a 13:00 o tarde).',
        },
      },
      required: ['codigo', 'nuevaFecha', 'franjaHoraria'],
    },
  },
];

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY_MISSING');
    (err as Error & { status?: number }).status = 500;
    throw err;
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry(
  ai: GoogleGenAI,
  contents: Content[],
  attempts = 2
) {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await ai.models.generateContent({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          tools: [{ functionDeclarations: toolDeclarations }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      // Only retry transient server/network errors
      if (status && status >= 400 && status < 500) {
        throw err;
      }
      if (i < attempts - 1) {
        await new Promise((r) => setTimeout(r, 400 * (i + 1)));
      }
    }
  }
  throw lastError;
}

export interface IncomingHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

export async function runCoffeeConciergeChat(
  message: string,
  history: IncomingHistoryItem[] = []
): Promise<ChatApiResponse> {
  const ai = getGeminiClient();

  const recentHistory = history
    .filter((item) => item && typeof item.text === 'string' && item.text.trim().length > 0)
    .slice(-10);

  const contents: Content[] = recentHistory.map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.text }],
  }));

  contents.push({
    role: 'user',
    parts: [{ text: message }],
  });

  const referencedOrdersMap = new Map<string, Order>();
  const referencedCoffeesMap = new Map<string, CoffeeLot>();
  const toolsUsed: string[] = [];

  let response = await generateWithRetry(ai, contents);
  let rounds = 0;
  const MAX_TOOL_ROUNDS = 4;

  while (response.functionCalls && response.functionCalls.length > 0 && rounds < MAX_TOOL_ROUNDS) {
    rounds += 1;
    const previousContent = response.candidates?.[0]?.content;
    if (previousContent) {
      contents.push(previousContent);
    }

    const functionResponseParts: Part[] = [];

    for (const call of response.functionCalls) {
      const name = call.name ?? '';
      const args = (call.args ?? {}) as Record<string, unknown>;
      toolsUsed.push(name);

      let toolOutput: Record<string, unknown> = {};

      if (name === 'consultar_pedido_por_codigo') {
        const codigo = String(args.codigo ?? '');
        const order = findOrderByCode(codigo);
        if (order) {
          referencedOrdersMap.set(order.code, order);
          toolOutput = { encontrado: true, pedido: order };
        } else {
          toolOutput = {
            encontrado: false,
            mensaje: `No existe un pedido registrado con el código "${codigo}". Pide al cliente verificar el código (ejemplo SA-2026-1042) o proporcionar su correo electrónico.`,
          };
        }
      } else if (name === 'buscar_pedidos_por_cliente') {
        const consulta = String(args.consulta ?? '');
        const orders = findOrdersByCustomer(consulta);
        for (const o of orders) {
          referencedOrdersMap.set(o.code, o);
        }
        toolOutput = {
          total: orders.length,
          pedidos: orders,
          mensaje:
            orders.length === 0
              ? `No se encontraron pedidos para "${consulta}".`
              : `Se encontraron ${orders.length} pedido(s).`,
        };
      } else if (name === 'consultar_catalogo_cafes') {
        const busqueda = args.busqueda ? String(args.busqueda) : undefined;
        const proceso = args.proceso ? String(args.proceso) : undefined;
        const metodo = args.metodo ? String(args.metodo) : undefined;
        let matches = searchCoffeeCatalog({
          query: busqueda,
          process: proceso,
          brewMethod: metodo,
        });
        const fallbackAll = matches.length === 0;
        if (fallbackAll) {
          matches = COFFEE_CATALOG;
        }
        for (const c of matches) {
          referencedCoffeesMap.set(c.id, c);
        }
        toolOutput = {
          coincidenciaExacta: !fallbackAll,
          total: matches.length,
          cafes: matches,
        };
      } else if (name === 'consultar_info_empresa') {
        toolOutput = {
          tema: String(args.tema ?? 'general'),
          empresa: COMPANY_INFO,
        };
      } else if (name === 'reprogramar_entrega_pedido') {
        const codigo = String(args.codigo ?? '');
        const nuevaFecha = String(args.nuevaFecha ?? '');
        const franjaHoraria = String(args.franjaHoraria ?? '');
        const result = rescheduleOrderDelivery(codigo, nuevaFecha, franjaHoraria);
        if (result.order) {
          referencedOrdersMap.set(result.order.code, result.order);
        }
        toolOutput = result;
      } else {
        toolOutput = { error: `Herramienta desconocida: ${name}` };
      }

      functionResponseParts.push({
        functionResponse: {
          id: call.id,
          name,
          response: toolOutput,
        },
      });
    }

    contents.push({
      role: 'user',
      parts: functionResponseParts,
    });

    response = await generateWithRetry(ai, contents);
  }

  const replyText =
    response.text?.trim() ||
    'He consultado la información solicitada. ¿Hay algún otro detalle sobre nuestros cafés o tu pedido en el que pueda ayudarte?';

  return {
    reply: replyText,
    referencedOrders: Array.from(referencedOrdersMap.values()),
    referencedCoffees: Array.from(referencedCoffeesMap.values()),
    toolsUsed,
  };
}
