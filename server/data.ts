import type {
  CoffeeLot,
  CompanyInfo,
  GrindOption,
  Order,
  OrderItem,
  OrderStatus,
  OrderTimelineStep,
} from '../src/types.ts';

export const COMPANY_INFO: CompanyInfo = {
  name: 'Sierra Alta Tostadores',
  foundedYear: 2019,
  headquarters: 'Calle 11A #43D-28, Barrio Manila, Medellín, Colombia',
  roasterModel: 'Loring S15 Falcon (convección limpia de bajo consumo)',
  roastingSchedule:
    'Tostamos bajo pedido todos los martes y viernes. Los pedidos confirmados antes de las 14:00 (GMT-5) entran en la siguiente tanda.',
  supportHours: 'Lunes a sábado de 08:00 a 19:00 (hora Colombia, GMT-5).',
  email: 'hola@sierraaltatostadores.com',
  phone: '+57 (604) 520 8419',
  shipping: {
    standardDays: '2 a 4 días hábiles después de la fecha de tueste',
    standardCostUsd: 5.0,
    freeShippingThresholdUsd: 45.0,
    expressDays: '24 a 48 horas hábiles tras el despacho',
    expressCostUsd: 11.0,
    coverage: 'Envíos nacionales a toda Colombia y envíos internacionales prioritarios vía DHL Express.',
  },
  freshnessPolicy:
    'Garantía de frescura: cada bolsa se despacha en un máximo de 72 horas tras el tueste, sellada con válvula desgasificadora unidireccional y fecha de tueste impresa en el lote.',
  returnsPolicy:
    'Si una bolsa llega dañada, con la molienda equivocada o presenta algún defecto sensorial, realizamos reposición gratuita dentro de los 14 días posteriores a la entrega.',
  wholesaleInfo:
    'Ofrecemos programas de comercio directo para cafeterías, hoteles y oficinas a partir de 8 kg mensuales, con calibración de perfiles de tueste y asesoría de barismo.',
  subscriptionsInfo:
    'Suscripción Rotativa Mensual (2 bolsas de 250g) con 12% de descuento, envío gratuito incluido y acceso anticipado a micro-lotes de reserva.',
  grindGuide: {
    'Grano entero': 'Recomendado para preservar compuestos aromáticos hasta el momento de moler en casa.',
    'Filtro V60 / Chemex': 'Molienda media-fina uniforme para extracciones limpias de 2:30 a 3:30 min.',
    'Prensa francesa': 'Molienda gruesa de baja sedimentación ideal para inmersión de 4 minutos.',
    Espresso: 'Molienda fina calibrada para máquinas de presión de 9 bares (extracción de 26–30 seg).',
  },
};

export const COFFEE_CATALOG: CoffeeLot[] = [
  {
    id: 'LOT-QUINDIO-04',
    slug: 'quindio-geisha-reserva',
    name: 'Quindío Geisha Reserva',
    region: 'Pijao, Quindío',
    farm: 'Finca Buenos Aires',
    producer: 'Familia Ospina',
    altitude: '1.980 m s. n. m.',
    varietal: 'Geisha',
    process: 'Reserva',
    processDetail: 'Lavado con fermentación anaeróbica de 48 horas',
    roastLevel: 'Claro',
    scaScore: 90.25,
    tastingNotes: ['Bergamota', 'Flor de azahar', 'Durazno blanco', 'Té de jazmín'],
    brewMethods: ['V60', 'Origami', 'Kalita Wave', 'Chemex'],
    brewRecipe: {
      method: 'V60 / Filtro cónico',
      dose: '15 g',
      water: '250 ml',
      temperature: '93 °C',
      time: '2:45 min',
    },
    weightGrams: 250,
    priceUsd: 34.0,
    stock: 9,
    harvestSeason: 'Cosecha Principal 2026',
    isReserve: true,
    imageUrl: '/src/assets/images/coffee_quindio_geisha_1795986165555.jpg',
    description:
      'Micro-lote de altura con fermentación controlada en biorreactores sellados. Taza cristalina de cuerpo sedoso, acidez cítrica brillante y final floral persistente.',
  },
  {
    id: 'LOT-HUILA-01',
    slug: 'huila-bourbon-rosado',
    name: 'Huila Bourbon Rosado',
    region: 'Acevedo, Huila',
    farm: 'Finca El Mirador',
    producer: 'Lucía & Hernán Rojas',
    altitude: '1.850 m s. n. m.',
    varietal: 'Bourbon Rosado',
    process: 'Lavado',
    processDetail: 'Lavado tradicional con oxidación previa de 18 horas',
    roastLevel: 'Claro-Medio',
    scaScore: 88.5,
    tastingNotes: ['Toronja rosada', 'Panela orgánica', 'Flor de jazmín'],
    brewMethods: ['V60', 'Chemex', 'Aeropress', 'Filtro automático'],
    brewRecipe: {
      method: 'Chemex o V60',
      dose: '18 g',
      water: '300 ml',
      temperature: '92 °C',
      time: '3:00 min',
    },
    weightGrams: 250,
    priceUsd: 21.0,
    stock: 28,
    harvestSeason: 'Cosecha Noviembre 2026',
    imageUrl: '/src/assets/images/coffee_huila_bourbon_1795986162619.jpg',
    description:
      'Nuestro origen más versátil para métodos filtrados. Dulzura limpia a caña fresca equilibrada con acidez jugosa de cítricos rosados.',
  },
  {
    id: 'LOT-SIERRA-02',
    slug: 'sierra-nevada-caturra',
    name: 'Sierra Nevada Caturra',
    region: 'Sierra Nevada, Magdalena',
    farm: 'Comunidad Seynekun',
    producer: 'Asociación de Productores Indígenas',
    altitude: '1.650 m s. n. m.',
    varietal: 'Caturra Rojo',
    process: 'Natural',
    processDetail: 'Secado lento al sol en camas africanas durante 22 días',
    roastLevel: 'Medio',
    scaScore: 87.5,
    tastingNotes: ['Frutos rojos maduros', 'Cacao al 70%', 'Ciruela pasa'],
    brewMethods: ['Espresso', 'Moka italiana', 'Prensa francesa', 'Bebidas con leche'],
    brewRecipe: {
      method: 'Espresso doble',
      dose: '18 g',
      water: '36 g de extracción',
      temperature: '93 °C',
      time: '28 seg',
    },
    weightGrams: 250,
    priceUsd: 19.5,
    stock: 34,
    harvestSeason: 'Cosecha Octubre 2026',
    imageUrl: '/src/assets/images/coffee_sierra_natural_1795986164499.jpg',
    description:
      'Cultivado bajo sombra nativa frente al Caribe. Cuerpo cremoso, dulzura intensa a fruta roja y notas profundas de chocolate oscuro que brillan en espresso.',
  },
  {
    id: 'LOT-TOLIMA-03',
    slug: 'tolima-cana-descafeinado',
    name: 'Tolima Caña Descafeinado',
    region: 'Planadas, Tolima',
    farm: 'Finca La Pradera',
    producer: 'Cooperativa Cafetera del Sur',
    altitude: '1.780 m s. n. m.',
    varietal: 'Castillo & Colombia',
    process: 'Descafeinado',
    processDetail: 'Descafeinado natural con acetato de etilo de caña de azúcar',
    roastLevel: 'Medio',
    scaScore: 86.75,
    tastingNotes: ['Caramelo blando', 'Avellana tostada', 'Manzana roja'],
    brewMethods: ['Espresso', 'Prensa francesa', 'V60', 'Moka italiana'],
    brewRecipe: {
      method: 'Prensa francesa',
      dose: '20 g',
      water: '300 ml',
      temperature: '91 °C',
      time: '4:00 min',
    },
    weightGrams: 250,
    priceUsd: 18.5,
    stock: 19,
    harvestSeason: 'Cosecha Noviembre 2026',
    imageUrl: '/src/assets/images/coffee_tolima_decaf_1795986165434.jpg',
    description:
      'Libre de cafeína en un 99.9% sin solventes sintéticos. Conserva toda la dulzura acaramelada y textura redonda de un café de altura para disfrutar a cualquier hora.',
  },
];

function buildTimeline(
  status: OrderStatus,
  dates: {
    createdAt: string;
    roastDate: string;
    packedAt?: string;
    shippedAt?: string;
    deliveredAt?: string;
  },
  lastDetail?: string
): OrderTimelineStep[] {
  const orderIndex: Record<OrderStatus, number> = {
    confirmado: 0,
    en_tueste: 1,
    empacado: 2,
    en_transito: 3,
    incidencia: 3,
    entregado: 4,
  };
  const currentIdx = orderIndex[status];

  const steps: Array<{
    key: OrderTimelineStep['key'];
    label: string;
    timestamp?: string;
    detail: string;
  }> = [
    {
      key: 'confirmado',
      label: 'Confirmado',
      timestamp: dates.createdAt,
      detail: 'Pago validado y molienda registrada.',
    },
    {
      key: 'en_tueste',
      label: 'En tueste',
      timestamp: currentIdx >= 1 ? dates.roastDate : undefined,
      detail: 'Tostado en micro-lote en Loring S15.',
    },
    {
      key: 'empacado',
      label: 'Empacado',
      timestamp: currentIdx >= 2 ? dates.packedAt ?? dates.roastDate : undefined,
      detail: 'Control sensorial y sellado con válvula.',
    },
    {
      key: 'en_transito',
      label: status === 'incidencia' ? 'Incidencia' : 'En tránsito',
      timestamp: currentIdx >= 3 ? dates.shippedAt : undefined,
      detail:
        status === 'incidencia' && lastDetail
          ? lastDetail
          : 'Despachado con guía de seguimiento activa.',
    },
    {
      key: 'entregado',
      label: 'Entregado',
      timestamp: status === 'entregado' ? dates.deliveredAt : undefined,
      detail: 'Recibido en dirección de destino.',
    },
  ];

  return steps.map((step, index) => ({
    key: step.key,
    label: step.label,
    completed: index < currentIdx || (status === 'entregado' && index === 4),
    current: index === currentIdx && status !== 'entregado',
    timestamp: step.timestamp,
    detail: step.detail,
  }));
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  confirmado: 'Confirmado',
  en_tueste: 'En tueste',
  empacado: 'Empacado',
  en_transito: 'En tránsito',
  entregado: 'Entregado',
  incidencia: 'Incidencia de entrega',
};

const ordersStore: Order[] = [
  {
    code: 'SA-2026-1042',
    customerName: 'Claudia Arroyave',
    customerEmail: 'claudia.arroyave@ejemplo.com',
    city: 'Bogotá, Colombia',
    address: 'Cra 11 #84-20, Apto 502',
    status: 'en_transito',
    statusLabel: STATUS_LABELS.en_transito,
    createdAt: '2026-11-26',
    roastDate: '2026-11-27',
    estimatedDelivery: '2026-11-30',
    carrier: 'DHL Express',
    trackingNumber: 'DHL-88492014CO',
    shippingMethod: 'Estándar',
    shippingCostUsd: 0,
    subtotalUsd: 55.0,
    totalUsd: 55.0,
    lastUpdate: 'En centro de distribución Bogotá Norte; programado para reparto el 30 de noviembre entre 09:00 y 14:00.',
    items: [
      {
        coffeeId: 'LOT-HUILA-01',
        coffeeName: 'Huila Bourbon Rosado',
        grind: 'Grano entero',
        weightGrams: 250,
        quantity: 1,
        unitPriceUsd: 21.0,
      },
      {
        coffeeId: 'LOT-QUINDIO-04',
        coffeeName: 'Quindío Geisha Reserva',
        grind: 'Filtro V60 / Chemex',
        weightGrams: 250,
        quantity: 1,
        unitPriceUsd: 34.0,
      },
    ],
    timeline: buildTimeline('en_transito', {
      createdAt: '26 nov 2026',
      roastDate: '27 nov 2026',
      packedAt: '27 nov 2026',
      shippedAt: '28 nov 2026',
    }),
  },
  {
    code: 'SA-2026-1048',
    customerName: 'Mateo Restrepo',
    customerEmail: 'mateo.restrepo@ejemplo.com',
    city: 'Medellín, Colombia',
    address: 'Calle 10A #36-18, El Poblado',
    status: 'en_tueste',
    statusLabel: STATUS_LABELS.en_tueste,
    createdAt: '2026-11-28',
    roastDate: '2026-11-29',
    estimatedDelivery: '2026-12-01',
    carrier: 'Mensajería Local Sierra Alta',
    shippingMethod: 'Estándar',
    shippingCostUsd: 5.0,
    subtotalUsd: 39.0,
    totalUsd: 44.0,
    lastUpdate: 'Lote asignado a la tanda de tueste de hoy en Loring S15; reposo y empaque programados para mañana.',
    items: [
      {
        coffeeId: 'LOT-SIERRA-02',
        coffeeName: 'Sierra Nevada Caturra',
        grind: 'Espresso',
        weightGrams: 250,
        quantity: 2,
        unitPriceUsd: 19.5,
      },
    ],
    timeline: buildTimeline('en_tueste', {
      createdAt: '28 nov 2026',
      roastDate: '29 nov 2026',
    }),
  },
  {
    code: 'SA-2026-1051',
    customerName: 'Andrés Villalobos',
    customerEmail: 'andres.v@ejemplo.com',
    city: 'Cali, Colombia',
    address: 'Av. 6N #23-45, Oficina 304',
    status: 'empacado',
    statusLabel: STATUS_LABELS.empacado,
    createdAt: '2026-11-27',
    roastDate: '2026-11-28',
    estimatedDelivery: '2026-12-01',
    carrier: 'Coordinadora Express',
    trackingNumber: 'CE-99301244',
    shippingMethod: 'Express',
    shippingCostUsd: 0,
    subtotalUsd: 53.5,
    totalUsd: 53.5,
    lastUpdate: 'Sellado en bolsa con válvula desgasificadora; guía generada en espera de recolección del courier.',
    items: [
      {
        coffeeId: 'LOT-QUINDIO-04',
        coffeeName: 'Quindío Geisha Reserva',
        grind: 'Grano entero',
        weightGrams: 250,
        quantity: 1,
        unitPriceUsd: 34.0,
      },
      {
        coffeeId: 'LOT-SIERRA-02',
        coffeeName: 'Sierra Nevada Caturra',
        grind: 'Prensa francesa',
        weightGrams: 250,
        quantity: 1,
        unitPriceUsd: 19.5,
      },
    ],
    timeline: buildTimeline('empacado', {
      createdAt: '27 nov 2026',
      roastDate: '28 nov 2026',
      packedAt: '29 nov 2026',
    }),
  },
  {
    code: 'SA-2026-1035',
    customerName: 'Sofía Mendoza',
    customerEmail: 'sofia.mendoza@ejemplo.com',
    city: 'Madrid, España',
    address: 'Calle de Velázquez 42, 3º Izq',
    status: 'entregado',
    statusLabel: STATUS_LABELS.entregado,
    createdAt: '2026-11-19',
    roastDate: '2026-11-20',
    estimatedDelivery: '2026-11-24',
    deliveredAt: '2026-11-23',
    carrier: 'DHL Express Internacional',
    trackingNumber: 'DHL-77210945ES',
    shippingMethod: 'Express',
    shippingCostUsd: 11.0,
    subtotalUsd: 39.5,
    totalUsd: 50.5,
    lastUpdate: 'Entregado el 23 de noviembre a las 11:18 en portería del edificio. Firmado por S. Mendoza.',
    items: [
      {
        coffeeId: 'LOT-TOLIMA-03',
        coffeeName: 'Tolima Caña Descafeinado',
        grind: 'Prensa francesa',
        weightGrams: 250,
        quantity: 1,
        unitPriceUsd: 18.5,
      },
      {
        coffeeId: 'LOT-HUILA-01',
        coffeeName: 'Huila Bourbon Rosado',
        grind: 'Grano entero',
        weightGrams: 250,
        quantity: 1,
        unitPriceUsd: 21.0,
      },
    ],
    timeline: buildTimeline('entregado', {
      createdAt: '19 nov 2026',
      roastDate: '20 nov 2026',
      packedAt: '20 nov 2026',
      shippedAt: '21 nov 2026',
      deliveredAt: '23 nov 2026',
    }),
  },
  {
    code: 'SA-2026-1039',
    customerName: 'Carlos Echeverri',
    customerEmail: 'carlos.echeverri@ejemplo.com',
    city: 'Barranquilla, Colombia',
    address: 'Cra 53 #76-120, Torre B',
    status: 'incidencia',
    statusLabel: STATUS_LABELS.incidencia,
    createdAt: '2026-11-24',
    roastDate: '2026-11-25',
    estimatedDelivery: '2026-11-28',
    carrier: 'DHL Express',
    trackingNumber: 'DHL-88471102CO',
    shippingMethod: 'Estándar',
    shippingCostUsd: 5.0,
    subtotalUsd: 42.0,
    totalUsd: 47.0,
    lastUpdate: 'Primer intento de entrega fallido por destinatario ausente. Puede reprogramar la entrega sin costo indicando nueva fecha y franja horaria.',
    incidentNote: 'Destinatario ausente en el primer intento (28 nov 2026, 15:40). Paquete resguardado en bodega climatizada.',
    items: [
      {
        coffeeId: 'LOT-HUILA-01',
        coffeeName: 'Huila Bourbon Rosado',
        grind: 'Grano entero',
        weightGrams: 250,
        quantity: 2,
        unitPriceUsd: 21.0,
      },
    ],
    timeline: buildTimeline(
      'incidencia',
      {
        createdAt: '24 nov 2026',
        roastDate: '25 nov 2026',
        packedAt: '25 nov 2026',
        shippedAt: '26 nov 2026',
      },
      'Primer intento de entrega fallido (destinatario ausente). Listo para reprogramar.'
    ),
  },
  {
    code: 'SA-2026-1053',
    customerName: 'Valentina Ospina',
    customerEmail: 'valentina.ospina@ejemplo.com',
    city: 'Ciudad de México, México',
    address: 'Calle Colima 185, Roma Norte',
    status: 'confirmado',
    statusLabel: STATUS_LABELS.confirmado,
    createdAt: '2026-11-29',
    roastDate: '2026-12-01',
    estimatedDelivery: '2026-12-05',
    carrier: 'DHL Express Internacional',
    shippingMethod: 'Estándar',
    shippingCostUsd: 5.0,
    subtotalUsd: 37.0,
    totalUsd: 42.0,
    lastUpdate: 'Pago confirmado correctamente. Tu café entrará en la jornada de tueste del martes 1 de diciembre.',
    items: [
      {
        coffeeId: 'LOT-TOLIMA-03',
        coffeeName: 'Tolima Caña Descafeinado',
        grind: 'Filtro V60 / Chemex',
        weightGrams: 250,
        quantity: 2,
        unitPriceUsd: 18.5,
      },
    ],
    timeline: buildTimeline('confirmado', {
      createdAt: '29 nov 2026',
      roastDate: '01 dic 2026',
    }),
  },
];

let nextOrderNumber = 1054;

export function getAllOrders(): Order[] {
  return [...ordersStore];
}

export function findOrderByCode(rawCode: string): Order | undefined {
  const normalized = rawCode.trim().toUpperCase().replace(/^#/, '');
  if (!normalized) return undefined;

  return ordersStore.find((order) => {
    const codeUpper = order.code.toUpperCase();
    return (
      codeUpper === normalized ||
      codeUpper.endsWith(`-${normalized}`) ||
      codeUpper.replace(/-/g, '') === normalized.replace(/-/g, '')
    );
  });
}

export function findOrdersByCustomer(query: string): Order[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return ordersStore.filter(
    (order) =>
      order.customerEmail.toLowerCase().includes(normalized) ||
      order.customerName.toLowerCase().includes(normalized) ||
      order.code.toLowerCase().includes(normalized)
  );
}

export function searchCoffeeCatalog(params: {
  query?: string;
  process?: string;
  brewMethod?: string;
}): CoffeeLot[] {
  const { query, process, brewMethod } = params;
  return COFFEE_CATALOG.filter((coffee) => {
    if (process) {
      const p = process.toLowerCase();
      const matchesProcess =
        coffee.process.toLowerCase().includes(p) ||
        coffee.processDetail.toLowerCase().includes(p);
      if (!matchesProcess) return false;
    }

    if (brewMethod) {
      const m = brewMethod.toLowerCase();
      const matchesMethod =
        coffee.brewMethods.some((bm) => bm.toLowerCase().includes(m)) ||
        coffee.brewRecipe.method.toLowerCase().includes(m);
      if (!matchesMethod) return false;
    }

    if (query) {
      const q = query.toLowerCase();
      const searchable = [
        coffee.name,
        coffee.region,
        coffee.varietal,
        coffee.process,
        coffee.processDetail,
        coffee.roastLevel,
        coffee.description,
        ...coffee.tastingNotes,
        ...coffee.brewMethods,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }

    return true;
  });
}

export function rescheduleOrderDelivery(
  rawCode: string,
  newDate: string,
  timeWindow: string
): { success: boolean; message: string; order?: Order } {
  const order = findOrderByCode(rawCode);
  if (!order) {
    return {
      success: false,
      message: `No se encontró ningún pedido con el código ${rawCode}.`,
    };
  }

  if (order.status === 'entregado') {
    return {
      success: false,
      message: `El pedido ${order.code} ya fue entregado el ${order.deliveredAt ?? 'fecha registrada'} y no requiere reprogramación.`,
      order,
    };
  }

  order.status = 'en_transito';
  order.statusLabel = STATUS_LABELS.en_transito;
  order.estimatedDelivery = newDate;
  order.incidentNote = undefined;
  order.lastUpdate = `Entrega reprogramada exitosamente para el ${newDate} en la franja ${timeWindow}. Guía ${order.trackingNumber ?? 'asignada'} reactivada con ${order.carrier}.`;
  order.timeline = buildTimeline('en_transito', {
    createdAt: order.timeline[0]?.timestamp ?? order.createdAt,
    roastDate: order.timeline[1]?.timestamp ?? order.roastDate,
    packedAt: order.timeline[2]?.timestamp ?? order.roastDate,
    shippedAt: 'Reprogramado hoy',
  });

  return {
    success: true,
    message: order.lastUpdate,
    order,
  };
}

export interface CreateOrderInput {
  customerName: string;
  customerEmail: string;
  city: string;
  address: string;
  shippingMethod: 'Estándar' | 'Express';
  items: Array<{
    coffeeId: string;
    grind: GrindOption;
    quantity: number;
  }>;
}

export function createNewOrder(input: CreateOrderInput): {
  error?: string;
  order?: Order;
} {
  if (!input.customerName.trim() || !input.customerEmail.trim() || !input.city.trim() || !input.address.trim()) {
    return { error: 'Por favor completa nombre, correo electrónico, ciudad y dirección de entrega.' };
  }

  if (!Array.isArray(input.items) || input.items.length === 0) {
    return { error: 'Agrega al menos un café a tu bolsa antes de confirmar el pedido.' };
  }

  const resolvedItems: OrderItem[] = [];
  let subtotal = 0;

  for (const item of input.items) {
    const lot = COFFEE_CATALOG.find((c) => c.id === item.coffeeId);
    if (!lot) {
      return { error: `El lote ${item.coffeeId} no existe en el catálogo.` };
    }
    const qty = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)));
    subtotal += lot.priceUsd * qty;
    resolvedItems.push({
      coffeeId: lot.id,
      coffeeName: lot.name,
      grind: item.grind,
      weightGrams: lot.weightGrams,
      quantity: qty,
      unitPriceUsd: lot.priceUsd,
    });
  }

  const shippingCost =
    input.shippingMethod === 'Express'
      ? COMPANY_INFO.shipping.expressCostUsd
      : subtotal >= COMPANY_INFO.shipping.freeShippingThresholdUsd
        ? 0
        : COMPANY_INFO.shipping.standardCostUsd;

  const code = `SA-2026-${nextOrderNumber++}`;
  const todayIso = '2026-11-29';
  const nextRoastIso = '2026-12-01';
  const estDeliveryIso = input.shippingMethod === 'Express' ? '2026-12-03' : '2026-12-05';

  const newOrder: Order = {
    code,
    customerName: input.customerName.trim(),
    customerEmail: input.customerEmail.trim().toLowerCase(),
    city: input.city.trim(),
    address: input.address.trim(),
    status: 'confirmado',
    statusLabel: STATUS_LABELS.confirmado,
    createdAt: todayIso,
    roastDate: nextRoastIso,
    estimatedDelivery: estDeliveryIso,
    carrier: input.shippingMethod === 'Express' ? 'DHL Express' : 'Coordinadora Express',
    shippingMethod: input.shippingMethod,
    shippingCostUsd: shippingCost,
    subtotalUsd: Number(subtotal.toFixed(2)),
    totalUsd: Number((subtotal + shippingCost).toFixed(2)),
    lastUpdate: `Pedido confirmado. Reservado para la jornada de tueste del martes 1 de diciembre en nuestra tostaduría de Medellín.`,
    items: resolvedItems,
    timeline: buildTimeline('confirmado', {
      createdAt: '29 nov 2026',
      roastDate: '01 dic 2026',
    }),
  };

  // Decrement stock cleanly
  for (const item of resolvedItems) {
    const lot = COFFEE_CATALOG.find((c) => c.id === item.coffeeId);
    if (lot) {
      lot.stock = Math.max(0, lot.stock - item.quantity);
    }
  }

  ordersStore.unshift(newOrder);
  return { order: newOrder };
}
