# Política Corporativa de Inteligencia Artificial

**Organización:** Sierra Alta Tostadores  
**Código de documento:** POL-IA-001  
**Versión:** 1.0  
**Fecha de vigencia:** 29 de noviembre de 2026  
**Próxima revisión obligatoria:** Noviembre de 2027  
**Responsables:** Comité de Gobernanza de IA y Encargado de Protección de Datos (DPO)

---

## 1. Propósito y Alcance

Esta política establece el marco obligatorio para el diseño, adquisición, despliegue, operación y retiro de sistemas de Inteligencia Artificial (IA) en **Sierra Alta Tostadores**, incluyendo el asistente conversacional de consultas comerciales y verificación de pedidos, herramientas analíticas y modelos de terceros integrados vía API.

Es de cumplimiento obligatorio para directivos, colaboradores, equipos técnicos, atención al cliente, contratistas y proveedores tecnológicos que traten datos o construyan soluciones de IA en nombre de la empresa.

### 1.1 Clasificación de Riesgo de Sistemas de IA

| Nivel de riesgo | Descripción y ejemplos | Controles exigidos |
| :--- | :--- | :--- |
| **Prohibido** | Perfilado discriminatorio, manipulación conductual oculta, inferencia biométrica o uso de datos sensibles sin base legal. | Bloqueo absoluto. No se autoriza su desarrollo ni contratación. |
| **Alto** | Decisiones con impacto financiero, contractual o legal significativo (reembolsos mayores, bloqueo de cuentas, evaluación crediticia mayorista). | Evaluación de impacto (RIPD), auditoría de sesgos y aprobación humana obligatoria (*Human-in-the-Loop*). |
| **Medio** | Acciones operativas acotadas (reprogramación de entregas con incidencia, recomendación personalizada de productos). | Validación determinística por herramientas, registro de auditoría y supervisión *Human-on-the-Loop*. |
| **Bajo** | Consultas informativas sobre catálogo, recetas de preparación, políticas públicas y lectura del estado de pedidos. | Transparencia frente al usuario, grounding en datos verificados y muestreo periódico de calidad. |

---

## 2. Gobernanza de IA (AI Governance)

### 2.1 Estructura y Responsabilidades

- **Comité de Gobernanza de IA** (Dirección General, Legal/Privacidad, Tecnología y Operaciones): aprueba nuevos casos de uso de riesgo medio/alto, revisa auditorías trimestrales y actualiza anualmente esta política.
- **Responsable de Sistemas de IA (AI Owner):** mantiene el inventario actualizado de modelos, versiones de prompts, herramientas conectadas (*function calling*) y métricas de desempeño.
- **Encargado de Protección de Datos (DPO / Encarregado):** supervisa el cumplimiento de la LGPD, valida evaluaciones de impacto (RIPD) y atiende solicitudes de titulares.
- **Equipo de Ingeniería y Seguridad:** garantiza ejecución exclusivamente en servidor, protección de claves API, control de accesos mínimo necesario y trazabilidad de invocaciones.

### 2.2 Ciclo de Vida, Inventario y Gestión de Proveedores

1. **Registro único de IA:** Todo modelo, API externa o automatización debe registrarse antes de pasar a producción indicando finalidad, proveedor, versión, datos procesados y nivel de riesgo.
2. **Due diligence de proveedores:** Solo se contratarán proveedores de IA que garanticen contractualmente que los datos de los clientes no se utilizan para reentrenar modelos públicos, ofrezcan cifrado en tránsito y en reposo y permitan auditoría de seguridad.
3. **Veracidad operativa (Grounding):** El asistente conversacional tiene prohibido inventar precios, disponibilidad, guías o estados de pedidos; toda respuesta operativa debe consultar en tiempo real las fuentes autorizadas mediante funciones verificadas.
4. **Trazabilidad y auditoría:** Cada invocación de herramientas operativas (como consultas o reprogramaciones de entrega) debe conservar un registro auditable con fecha, acción ejecutada y resultado, sin almacenar secretos ni datos innecesarios.

---

## 3. Mitigación de Sesgos y Equidad

La empresa adopta un enfoque preventivo y continuo para evitar que los sistemas de IA generen resultados injustos, discriminatorios o inexactos por razón de origen geográfico, idioma, género, edad, condición socioeconómica o historial de compra.

### 3.1 Controles Técnicos y Metodológicos

- **Evaluación previa al despliegue:** Antes de liberar cambios en prompts, modelos o reglas, se ejecutan pruebas con escenarios diversos (distintos acentos, modismos regionales de español, pedidos nacionales e internacionales, incidencias y reclamos).
- **Neutralidad comercial y de precios:** Las recomendaciones de cafés especiales deben basarse exclusivamente en criterios objetivos declarados por el cliente (método de extracción, perfil sensorial, descafeinado o presupuesto), prohibiéndose la discriminación algorítmica de precios o prioridades de entrega.
- **Control de alucinaciones:** Las salidas generativas se restringen mediante instrucciones de sistema auditadas y respuestas estructuradas provenientes de la base de pedidos y catálogo oficial.
- **Auditorías trimestrales de equidad:** El equipo de Calidad revisa una muestra estratificada de conversaciones (mínimo 5% mensual o 200 interacciones) para medir tasa de error, tono respetuoso, consistencia entre regiones y precisión factual.
- **Protocolo de remediación:** Ante cualquier sesgo o error sistemático detectado (tasa de desviación superior al 2%), se activa un plan correctivo en menos de 48 horas o la suspensión temporal de la funcionalidad afectada.

---

## 4. Cumplimiento de la LGPD (Ley Nº 13.709/2018)

Todo tratamiento de datos personales realizado mediante sistemas de IA cumple estrictamente con la **Lei Geral de Proteção de Dados Pessoais (LGPD)** de Brasil y estándares equivalentes de protección de datos en Latinoamérica y Europa.

### 4.1 Principios y Bases Legales (Arts. 6 y 7)

- **Finalidad, adecuación y necesidad (Minimización):** El asistente solicita únicamente los datos estrictamente necesarios para la consulta (código de pedido o correo electrónico registrado). Se prohíbe solicitar contraseñas, números completos de tarjeta o datos personales sensibles (Art. 11).
- **Base legal definida:**
  - *Ejecución de contrato (Art. 7, V):* verificación del estado de pedidos, envío y reprogramación de entregas solicitadas por el titular.
  - *Consentimiento expreso (Art. 7, I):* suscripciones comerciales o personalización opcional fuera del servicio contratado.
  - *Interés legítimo (Art. 7, IX):* mejora de calidad y prevención de fraude, respaldado por evaluación previa (LIA) y derecho de oposición.
- **Transparencia:** Todo usuario es informado de manera clara, visible y en lenguaje sencillo de que interactúa con un sistema de IA y de qué datos se consultan para atender su solicitud.

### 4.2 Derechos de los Titulares y Decisiones Automatizadas (Arts. 18 y 20)

- **Ejercicio de derechos (Art. 18):** Los titulares pueden solicitar confirmación de tratamiento, acceso, corrección, anonimización, eliminación, portabilidad o revocación del consentimiento a través de `privacidad@sierraaltatostadores.com` (respuesta en un plazo máximo de 15 días).
- **Revisión de decisiones automatizadas (Art. 20):** Toda persona tiene derecho a solicitar la **revisión por un ser humano** de cualquier decisión tomada únicamente con base en tratamiento automatizado que afecte sus intereses, así como recibir explicación clara sobre los criterios y procedimientos utilizados.

### 4.3 Retención, Transferencia Internacional e Incidentes

- **Retención limitada:** Los historiales conversacionales temporales no se conservan de forma indefinida; los registros operativos asociados a pedidos siguen el plazo legal fiscal/contractual y posteriormente se anonimizan o eliminan.
- **Transferencia internacional (Art. 33):** Cuando el procesamiento de IA involucre servidores fuera del país del titular, se garantiza mediante cláusulas contractuales estándar y niveles adecuados de protección.
- **RIPD e incidentes de seguridad (Arts. 38 y 48):** Se mantiene un Relatório de Impacto à Proteção de Dados Pessoais (RIPD) actualizado para los sistemas de IA. Ante incidentes de seguridad con riesgo relevante, se notificará a la Autoridad Nacional (ANPD) y a los titulares afectados en los plazos reglamentarios.

---

## 5. Supervisión Humana (Human-in-the-Loop — HITL)

La IA en Sierra Alta Tostadores **asiste y agiliza** la atención al cliente, pero nunca reemplaza la responsabilidad ni el juicio humano en decisiones críticas.

### 5.1 Matriz de Autonomía y Puntos de Control

| Modo de supervisión | Alcance permitido | Ejemplos concretos |
| :--- | :--- | :--- |
| **Informativo supervisado** | Respuesta automática basada exclusivamente en catálogo y estado real del pedido. | Recomendación para V60, notas de cata, consulta del código `SA-2026-1042`. |
| **Human-on-the-Loop (HOTL)** | Acciones operativas reversibles dentro de reglas estrictas, con monitoreo posterior y alerta al equipo. | Reprogramación de entrega para pedidos con estado `incidencia` dentro de fechas habilitadas. |
| **Human-in-the-Loop (HITL)** | Aprobación o ejecución obligatoria por un agente humano antes de confirmar la decisión al cliente. | Reembolsos, cancelaciones, cambios de dirección de destino, compensaciones, disputas de cobro o quejas formales. |

### 5.2 Salvaguardas Operativas Obligatorias

1. **Escalamiento inmediato a humano:** El usuario puede solicitar atención por un agente humano en cualquier momento de la conversación, y el sistema debe derivar automáticamente ante frustración reiterada, reclamos complejos o solicitud de revisión bajo el Art. 20 de la LGPD.
2. **Prevención del sesgo de automatización:** Los revisores humanos reciben capacitación periódica para contrastar independientemente las sugerencias de la IA con el sistema de pedidos y están facultados para anular cualquier recomendación del modelo sin penalización.
3. **Interruptor de emergencia (*Kill Switch*):** El equipo de Operaciones y Tecnología puede desactivar de inmediato la ejecución de herramientas automáticas o el chatbot completo ante comportamientos anómalos, errores del proveedor o incidentes de privacidad, manteniendo activo el formulario de verificación directa de pedidos.

---

## 6. Cumplimiento, Capacitación y Revisión

- **Capacitación obligatoria:** Todo integrante con acceso a herramientas de IA recibe formación anual en gobernanza, detección de sesgos, protección de datos (LGPD) y supervisión humana.
- **Canal de reporte:** Cualquier colaborador o cliente puede reportar comportamientos inapropiados, sesgos o posibles brechas de privacidad al Comité de Gobernanza de IA (`privacidad@sierraaltatostadores.com`).
- **Actualización continua:** Esta política se revisa como mínimo una vez al año o de forma extraordinaria ante cambios normativos, incorporación de nuevos modelos o incidentes relevantes.
