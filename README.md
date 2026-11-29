# Sierra Alta Tostadores

Aplicación web full-stack para una empresa de café de especialidad que integra un asistente conversacional (chatbot) para responder consultas sobre el catálogo, métodos de preparación y políticas de la tostaduría, así como verificar y gestionar el estado de pedidos en tiempo real.

## Funcionalidades principales

- **Asistente conversacional**: Responde dudas sobre orígenes, notas de cata, molienda, recetas de preparación, horarios de tueste y envíos, además de consultar pedidos por código o correo y reprogramar entregas con incidencia.
- **Catálogo de micro-lotes**: Filtros por proceso (`Lavado`, `Natural`, `Descafeinado`, `Reserva`), ficha técnica con receta sugerida y selección de molienda.
- **Verificación de pedidos**: Búsqueda directa por código o correo electrónico, línea de tiempo de 5 etapas (`Confirmado`, `En tueste`, `Empacado`, `En tránsito`, `Entregado`) y directorio de pedidos recientes.
- **Bolsa de compra y pedidos de prueba**: Permite simular nuevos pedidos que quedan registrados de inmediato para su verificación tanto en el panel de seguimiento como en el chatbot.

## Requisitos previos

- Node.js 22 o superior
- Una clave de API válida para el servicio de chat (configurada como `GEMINI_API_KEY`)

## Instalación y ejecución local

1. Clona este repositorio e instala las dependencias:

```bash
npm install
```

2. Crea un archivo `.env` a partir de `.env.example` y agrega tu clave:

```bash
cp .env.example .env
```

3. Inicia el servidor de desarrollo (puerto `3000`):

```bash
npm run dev
```

4. Para compilar para producción:

```bash
npm run build
npm start
```

## Pedidos de prueba incluidos

Puedes consultar cualquiera de estos códigos directamente en el chatbot o en la sección de seguimiento:

- `SA-2026-1042` — En tránsito (Bogotá)
- `SA-2026-1048` — En tueste (Medellín)
- `SA-2026-1051` — Empacado (Cali)
- `SA-2026-1035` — Entregado (Madrid)
- `SA-2026-1039` — Incidencia de entrega (permite reprogramación desde el chat)
- `SA-2026-1053` — Confirmado (Ciudad de México)
