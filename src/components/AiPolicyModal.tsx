import { useState } from 'react';
import { Download, X } from 'lucide-react';

interface AiPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PolicyTab = 'gobernanza' | 'sesgos' | 'lgpd' | 'hitl';

const POLICY_TABS: Array<{ id: PolicyTab; label: string }> = [
  { id: 'gobernanza', label: 'Gobernanza' },
  { id: 'sesgos', label: 'Mitigación de sesgos' },
  { id: 'lgpd', label: 'Cumplimiento LGPD' },
  { id: 'hitl', label: 'Human-in-the-Loop' },
];

const POLICY_MARKDOWN_SUMMARY = `# Política Corporativa de Inteligencia Artificial — Sierra Alta Tostadores
Código: POL-IA-001 · Versión 1.0 · Vigencia: Noviembre 2026

## 1. Gobernanza de IA
- Comité de Gobernanza de IA (Dirección, Privacidad/DPO, Tecnología y Operaciones).
- Clasificación obligatoria por riesgo (Prohibido, Alto, Medio, Bajo) y registro único de modelos y herramientas.
- Ejecución exclusivamente en servidor, protección de claves API y prohibición de uso de datos de clientes para entrenar modelos públicos.
- Grounding obligatorio: toda respuesta sobre pedidos, precios o stock proviene en tiempo real de fuentes autorizadas.

## 2. Mitigación de Sesgos y Equidad
- Pruebas previas al despliegue con escenarios lingüísticos y regionales diversos.
- Neutralidad comercial: recomendaciones basadas solo en criterios objetivos del cliente (método, perfil sensorial, descafeinado).
- Auditorías trimestrales de equidad (mínimo 5% mensual o 200 interacciones) y remediación en menos de 48 horas ante desviaciones >2%.

## 3. Cumplimiento de la LGPD (Ley Nº 13.709/2018)
- Minimización de datos (Art. 6): solo se solicita código de pedido o correo electrónico; prohibido recopilar datos sensibles (Art. 11).
- Bases legales (Art. 7): ejecución de contrato (seguimiento de pedidos), consentimiento expreso e interés legítimo evaluado (LIA).
- Derechos de los titulares (Art. 18) y Revisión humana de decisiones automatizadas (Art. 20) mediante privacidad@sierraaltatostadores.com.
- Retención limitada, transferencias internacionales con cláusulas estándar (Art. 33), RIPD actualizado y notificación de incidentes (Art. 48).

## 4. Supervisión Humana (Human-in-the-Loop)
- Nivel Informativo: consultas de catálogo y estado de pedidos con muestreo de calidad.
- Human-on-the-Loop: acciones acotadas y reversibles (ej. reprogramación de entregas con incidencia) con auditoría y alerta.
- Human-in-the-Loop obligatorio: reembolsos, cancelaciones, cambios de dirección, disputas de cobro y reclamos formales.
- Escalamiento humano inmediato, prevención del sesgo de automatización y mecanismo Kill Switch operativo.
`;

export function AiPolicyModal({ isOpen, onClose }: AiPolicyModalProps) {
  const [activeTab, setActiveTab] = useState<PolicyTab>('gobernanza');

  if (!isOpen) return null;

  function handleDownloadPolicy() {
    const blob = new Blob([POLICY_MARKDOWN_SUMMARY], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'POLITICA_CORPORATIVA_IA_SIERRA_ALTA.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-policy-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5E4DF] rounded-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E4DF] flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs text-[#575652]">
              <span className="font-mono tabular-nums">POL-IA-001</span> ·
              Versión 1.0 · Vigencia noviembre 2026
            </p>
            <h2
              id="ai-policy-title"
              className="mt-1 font-display text-2xl font-semibold text-[#141413]"
            >
              Política Corporativa de Inteligencia Artificial
            </h2>
          </div>

          <button
            type="button"
            aria-label="Cerrar política de IA"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#575652] hover:text-[#141413] hover:bg-[#F7F7F5] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-3 border-b border-[#E5E4DF] bg-[#FAFAF8] shrink-0">
          <div
            role="tablist"
            aria-label="Pilares de la política de IA"
            className="flex items-center gap-1 p-1 bg-[#ECEBE6] rounded-lg overflow-x-auto"
          >
            {POLICY_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#575652] hover:text-[#141413]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Policy Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5 text-sm text-[#292826] leading-relaxed chat-scroll">
          {activeTab === 'gobernanza' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#141413]">
                  01. Marco de Gobernanza y Clasificación de Riesgo
                </h3>
                <p className="mt-2 text-[#575652]">
                  Todo sistema de IA propio o de terceros utilizado por Sierra
                  Alta Tostadores se rige por supervisión institucional,
                  inventario formal y control del ciclo de vida antes de su
                  despliegue en producción.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg">
                  <p className="text-xs font-semibold text-[#141413]">
                    Comité de Gobernanza de IA
                  </p>
                  <p className="mt-1.5 text-xs text-[#575652]">
                    Integrado por Dirección General, DPO/Privacidad, Tecnología
                    y Operaciones. Aprueba casos de uso de riesgo medio y alto,
                    revisa auditorías trimestrales y gestiona incidentes.
                  </p>
                </div>
                <div className="p-4 bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg">
                  <p className="text-xs font-semibold text-[#141413]">
                    Veracidad operativa (Grounding)
                  </p>
                  <p className="mt-1.5 text-xs text-[#575652]">
                    El asistente consulta fuentes verificadas en tiempo real
                    mediante herramientas controladas en servidor; se prohíbe
                    inventar precios, existencias o estados de pedido.
                  </p>
                </div>
                <div className="p-4 bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg">
                  <p className="text-xs font-semibold text-[#141413]">
                    Evaluación de proveedores
                  </p>
                  <p className="mt-1.5 text-xs text-[#575652]">
                    Contratos con cláusulas de no reentrenamiento con datos de
                    clientes, cifrado en tránsito/reposo y protección de claves
                    exclusivamente en servidor.
                  </p>
                </div>
                <div className="p-4 bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg">
                  <p className="text-xs font-semibold text-[#141413]">
                    Trazabilidad y auditoría
                  </p>
                  <p className="mt-1.5 text-xs text-[#575652]">
                    Registro auditable de versiones de modelos, instrucciones de
                    sistema y acciones operativas ejecutadas, sujeto a revisión
                    anual obligatoria.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sesgos' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#141413]">
                  02. Mitigación de Sesgos y Equidad
                </h3>
                <p className="mt-2 text-[#575652]">
                  Prevenimos sesgos algorítmicos que afecten recomendaciones,
                  calidad de atención o condiciones comerciales por motivos de
                  región, idioma, perfil demográfico o historial del cliente.
                </p>
              </div>

              <ul className="space-y-3 border-t border-[#E5E4DF] pt-4 text-xs sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#1B4332] shrink-0">01.</span>
                  <span>
                    <strong className="text-[#141413]">
                      Pruebas previas representativas:
                    </strong>{' '}
                    evaluación obligatoria con consultas en distintos modismos
                    regionales de español, pedidos nacionales e internacionales
                    y escenarios de reclamo antes de cada cambio.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#1B4332] shrink-0">02.</span>
                  <span>
                    <strong className="text-[#141413]">
                      Neutralidad comercial:
                    </strong>{' '}
                    las recomendaciones de café responden únicamente a criterios
                    objetivos del cliente (método, notas sensoriales,
                    descafeinado). Se prohíbe la discriminación dinámica de
                    precios.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#1B4332] shrink-0">03.</span>
                  <span>
                    <strong className="text-[#141413]">
                      Auditorías trimestrales y remediación:
                    </strong>{' '}
                    muestreo mensual mínimo del 5% de interacciones (o 200
                    conversaciones). Si la tasa de desviación supera el 2%, se
                    ejecuta remediación en menos de 48 horas o suspensión
                    preventiva.
                  </span>
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'lgpd' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#141413]">
                  03. Cumplimiento de la LGPD (Ley Nº 13.709/2018)
                </h3>
                <p className="mt-2 text-[#575652]">
                  El tratamiento de datos personales en interacciones con IA se
                  ajusta estrictamente a los principios, bases legales y
                  derechos de los titulares previstos en la LGPD.
                </p>
              </div>

              <div className="divide-y divide-[#E5E4DF] border border-[#E5E4DF] rounded-lg bg-[#FAFAF8]">
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#141413]">
                    Minimización y finalidad (Arts. 6 y 11)
                  </p>
                  <p className="mt-1 text-xs text-[#575652]">
                    Solo se solicitan datos estrictamente necesarios (código de
                    pedido o correo). Está prohibido recopilar datos sensibles o
                    credenciales financieras en el chat.
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#141413]">
                    Bases legales verificadas (Art. 7)
                  </p>
                  <p className="mt-1 text-xs text-[#575652]">
                    Ejecución de contrato para seguimiento y entrega de pedidos,
                    consentimiento expreso para comunicaciones opcionales e
                    interés legítimo respaldado por evaluación previa (LIA).
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#141413]">
                    Derechos del titular y revisión automatizada (Arts. 18 y 20)
                  </p>
                  <p className="mt-1 text-xs text-[#575652]">
                    Los clientes pueden ejercer acceso, rectificación,
                    eliminación y solicitar la revisión humana de cualquier
                    decisión automatizada escribiendo a{' '}
                    <span className="font-mono text-[#141413]">
                      privacidad@sierraaltatostadores.com
                    </span>
                    .
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#141413]">
                    RIPD, transferencia internacional e incidentes (Arts. 33, 38
                    y 48)
                  </p>
                  <p className="mt-1 text-xs text-[#575652]">
                    Mantenimiento de informe de impacto (RIPD), cláusulas
                    contractuales estándar para procesamiento internacional y
                    notificación oportuna a la ANPD y a los titulares ante
                    incidentes de seguridad.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hitl' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#141413]">
                  04. Supervisión Humana (Human-in-the-Loop)
                </h3>
                <p className="mt-2 text-[#575652]">
                  La IA respalda la operación sin sustituir la responsabilidad
                  humana. Toda decisión con impacto contractual o financiero
                  exige validación de un especialista.
                </p>
              </div>

              <div className="border border-[#E5E4DF] rounded-lg overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAFAF8] border-b border-[#E5E4DF] text-[#575652]">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Nivel</th>
                      <th className="py-2.5 px-4 font-medium">Alcance</th>
                      <th className="py-2.5 px-4 font-medium">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E4DF]">
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#141413] whitespace-nowrap">
                        Informativo
                      </td>
                      <td className="py-3 px-4 text-[#575652]">
                        Catálogo, recetas y lectura de estado de pedidos
                      </td>
                      <td className="py-3 px-4 text-[#575652]">
                        Muestreo mensual de calidad
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#141413] whitespace-nowrap">
                        Human-on-the-Loop
                      </td>
                      <td className="py-3 px-4 text-[#575652]">
                        Reprogramación de entregas con incidencia
                      </td>
                      <td className="py-3 px-4 text-[#575652]">
                        Reglas acotadas + auditoría operativa
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#1B4332] whitespace-nowrap">
                        Human-in-the-Loop
                      </td>
                      <td className="py-3 px-4 text-[#575652]">
                        Reembolsos, cancelaciones, cambios de dirección y
                        reclamos
                      </td>
                      <td className="py-3 px-4 text-[#575652]">
                        Aprobación humana obligatoria previa
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#575652]">
                Incluye derecho de escalamiento inmediato a un agente humano,
                capacitación contra sesgo de automatización (*automation bias*)
                y botón de desactivación de emergencia (*Kill Switch*) que
                mantiene operativo el verificador manual de pedidos.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E5E4DF] bg-[#FAFAF8] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#575652]">
            Documento completo disponible en el repositorio:{' '}
            <span className="font-mono text-[#141413]">
              POLITICA_CORPORATIVA_IA.md
            </span>
          </p>

          <button
            type="button"
            onClick={handleDownloadPolicy}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar política (.md)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
