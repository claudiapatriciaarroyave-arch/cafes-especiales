import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  COFFEE_CATALOG,
  COMPANY_INFO,
  createNewOrder,
  findOrderByCode,
  findOrdersByCustomer,
  getAllOrders,
} from './server/data.ts';
import { runCoffeeConciergeChat } from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Catalog & Company Info
  app.get('/api/catalog', (_req, res) => {
    res.json({
      coffees: COFFEE_CATALOG,
      company: COMPANY_INFO,
    });
  });

  // Orders list & search
  app.get('/api/orders', (req, res) => {
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!query) {
      res.json({ orders: getAllOrders() });
      return;
    }

    const byCode = findOrderByCode(query);
    if (byCode) {
      res.json({ orders: [byCode] });
      return;
    }

    res.json({ orders: findOrdersByCustomer(query) });
  });

  // Single order lookup
  app.get('/api/orders/:code', (req, res) => {
    const order = findOrderByCode(req.params.code);
    if (!order) {
      res.status(404).json({
        error: `No encontramos ningún pedido con el código "${req.params.code}".`,
      });
      return;
    }
    res.json({ order });
  });

  // Create new order (immediately queryable by chatbot)
  app.post('/api/orders', (req, res) => {
    const result = createNewOrder(req.body ?? {});
    if (result.error || !result.order) {
      res.status(400).json({ error: result.error ?? 'No fue posible crear el pedido.' });
      return;
    }
    res.status(201).json({ order: result.order });
  });

  // Conversational chatbot powered by Gemini API + Function Calling
  app.post('/api/chat', async (req, res) => {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!message) {
      res.status(400).json({ error: 'Escribe una consulta para el asistente.' });
      return;
    }

    if (message.length > 1500) {
      res.status(400).json({ error: 'El mensaje es demasiado largo (máximo 1500 caracteres).' });
      return;
    }

    try {
      const result = await runCoffeeConciergeChat(message, history);
      res.json(result);
    } catch (error) {
      const err = error as { status?: number; message?: string };
      console.error('Error en /api/chat:', err);

      if (err.message === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error:
            'El servicio de asistente no cuenta con clave configurada en este entorno. Verifica la clave en Configuración > Secretos.',
        });
        return;
      }

      const status = typeof err.status === 'number' && err.status >= 400 && err.status < 600 ? err.status : 500;
      let userMessage =
        'No pudimos procesar tu consulta en este momento. Intenta de nuevo en unos segundos.';

      if (status === 400 || status === 403) {
        userMessage =
          'Error de autenticación con el servicio de asistente. Verifica la clave API en Configuración > Secretos.';
      } else if (status === 429) {
        userMessage =
          'El asistente alcanzó el límite temporal de solicitudes. Espera unos instantes o revisa tu cuota de API.';
      }

      res.status(status).json({ error: userMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sierra Alta Tostadores running at http://localhost:${PORT}`);
  });
}

startServer();
