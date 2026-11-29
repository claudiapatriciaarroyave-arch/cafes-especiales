import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  MessageSquare,
  Package,
  Truck,
} from 'lucide-react';
import type { Order, OrderStatus } from '../types';

interface OrderStatusCardProps {
  order: Order;
  compact?: boolean;
  onAskInChat?: (prompt: string) => void;
}

function StatusIcon({ status }: { status: OrderStatus }) {
  switch (status) {
    case 'entregado':
      return <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0" />;
    case 'en_transito':
      return <Truck className="w-4 h-4 text-[#1B4332] shrink-0" />;
    case 'empacado':
      return <Package className="w-4 h-4 text-[#141413] shrink-0" />;
    case 'en_tueste':
      return <Flame className="w-4 h-4 text-[#8C4A1C] shrink-0" />;
    case 'incidencia':
      return <AlertTriangle className="w-4 h-4 text-[#9B2C2C] shrink-0" />;
    case 'confirmado':
    default:
      return <Clock className="w-4 h-4 text-[#575652] shrink-0" />;
  }
}

function getStatusTextClass(status: OrderStatus): string {
  switch (status) {
    case 'entregado':
    case 'en_transito':
      return 'text-[#1B4332]';
    case 'en_tueste':
      return 'text-[#8C4A1C]';
    case 'incidencia':
      return 'text-[#9B2C2C]';
    default:
      return 'text-[#141413]';
  }
}

export function OrderStatusCard({
  order,
  compact = false,
  onAskInChat,
}: OrderStatusCardProps) {
  return (
    <div
      className={`bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E5E4DF]">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#575652]">
            <span className="font-mono font-medium text-[#141413] tabular-nums">
              {order.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{order.customerName}</span>
            <span aria-hidden="true">·</span>
            <span>{order.city}</span>
          </div>
          <div
            className={`mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold ${getStatusTextClass(
              order.status
            )}`}
          >
            <StatusIcon status={order.status} />
            <span>{order.statusLabel}</span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-[#575652]">Total del pedido</p>
          <p className="font-mono text-sm font-medium text-[#141413] tabular-nums">
            ${order.totalUsd.toFixed(2)} USD
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-4 border-b border-[#E5E4DF]">
        <ol className="grid grid-cols-5 gap-2">
          {order.timeline.map((step) => {
            const isIncidentStep =
              order.status === 'incidencia' && step.current;
            return (
              <li key={step.key} className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span
                    className={`h-1.5 w-full rounded-full transition-colors ${
                      isIncidentStep
                        ? 'bg-[#9B2C2C]'
                        : step.completed || step.current
                          ? 'bg-[#1B4332]'
                          : 'bg-[#E5E4DF]'
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] sm:text-xs font-medium leading-tight ${
                    isIncidentStep
                      ? 'text-[#9B2C2C]'
                      : step.completed || step.current
                        ? 'text-[#141413]'
                        : 'text-[#8C8A84]'
                  }`}
                >
                  {step.label}
                </span>
                {step.timestamp && (
                  <span className="mt-0.5 text-[10px] font-mono text-[#73716B] tabular-nums">
                    {step.timestamp}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Latest update & shipping details */}
      <div className="py-4 space-y-3">
        <p className="text-sm text-[#141413] leading-relaxed">
          {order.lastUpdate}
        </p>

        {order.incidentNote && (
          <div className="bg-[#FDF4F4] border border-[#F0D5D5] rounded-md p-3 text-xs text-[#7F2323] leading-relaxed">
            <strong className="font-semibold">Detalle de incidencia: </strong>
            {order.incidentNote}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 text-xs">
          <div>
            <p className="text-[#73716B]">Fecha de tueste</p>
            <p className="font-mono text-[#141413] tabular-nums mt-0.5">
              {order.roastDate}
            </p>
          </div>
          <div>
            <p className="text-[#73716B]">
              {order.deliveredAt ? 'Entregado el' : 'Entrega estimada'}
            </p>
            <p className="font-mono text-[#141413] tabular-nums mt-0.5">
              {order.deliveredAt ?? order.estimatedDelivery}
            </p>
          </div>
          <div>
            <p className="text-[#73716B]">Transportadora</p>
            <p className="text-[#141413] font-medium mt-0.5 truncate">
              {order.carrier}
            </p>
          </div>
          <div>
            <p className="text-[#73716B]">Guía de seguimiento</p>
            <p className="font-mono text-[#141413] tabular-nums mt-0.5 truncate">
              {order.trackingNumber ?? 'Pendiente de despacho'}
            </p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="pt-3 border-t border-[#E5E4DF]">
        <p className="text-xs text-[#73716B] mb-2">Artículos incluidos</p>
        <ul className="space-y-1.5">
          {order.items.map((item, idx) => (
            <li
              key={`${order.code}-${item.coffeeId}-${idx}`}
              className="flex items-center justify-between gap-4 text-xs sm:text-sm"
            >
              <div className="text-[#141413] min-w-0 truncate">
                <span className="font-mono tabular-nums mr-1.5 text-[#575652]">
                  {item.quantity}x
                </span>
                <span className="font-medium">{item.coffeeName}</span>
                <span className="text-[#73716B]">
                  {' '}
                  · {item.grind} · {item.weightGrams}g
                </span>
              </div>
              <span className="font-mono text-[#141413] tabular-nums shrink-0">
                ${(item.unitPriceUsd * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contextual action */}
      {onAskInChat && (
        <div className="mt-4 pt-3 border-t border-[#E5E4DF] flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onAskInChat(
                order.status === 'incidencia'
                  ? `Quiero reprogramar la entrega de mi pedido ${order.code} para el 2026-12-02 en la franja de 09:00 a 13:00.`
                  : `Dame el resumen actualizado y recomendaciones de conservación para mi pedido ${order.code}.`
              )
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#1B4332] bg-white border border-[#1B4332]/25 hover:bg-[#1B4332] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>
              {order.status === 'incidencia'
                ? 'Reprogramar en el asistente'
                : 'Consultar en el asistente'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
