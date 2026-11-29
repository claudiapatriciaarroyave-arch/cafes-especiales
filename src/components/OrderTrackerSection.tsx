import { useState } from 'react';
import { MessageSquare, Search } from 'lucide-react';
import type { Order } from '../types';
import { OrderStatusCard } from './OrderStatusCard';

interface OrderTrackerSectionProps {
  orders: Order[];
  isLoading: boolean;
  onAskInChat: (prompt: string) => void;
}

export function OrderTrackerSection({
  orders,
  isLoading,
  onAskInChat,
}: OrderTrackerSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderCode, setSelectedOrderCode] = useState<string | null>(
    null
  );
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const selectedOrder =
    orders.find((o) => o.code === selectedOrderCode) ?? orders[0] ?? null;

  async function handleDirectSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      setSearchError(null);
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      const res = await fetch(`/api/orders?q=${encodeURIComponent(q)}`);
      const data = (await res.json()) as { orders?: Order[]; error?: string };

      if (!res.ok) {
        throw new Error(data.error || 'No fue posible consultar el pedido.');
      }

      if (!data.orders || data.orders.length === 0) {
        setSearchError(
          `No encontramos pedidos para "${q}". Verifica el código (ej. SA-2026-1042) o el correo registrado.`
        );
        return;
      }

      setSelectedOrderCode(data.orders[0].code);
    } catch (err) {
      setSearchError(
        err instanceof Error
          ? err.message
          : 'Error al consultar el estado del pedido.'
      );
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <section
      id="pedidos"
      className="py-16 lg:py-20 border-t border-[#E5E4DF] bg-white scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#575652] mb-2">
              Seguimiento directo y sincronizado con el asistente
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
              Verificación de estado de pedidos
            </h2>
          </div>

          <form
            onSubmit={handleDirectSearch}
            className="flex items-center gap-2 w-full lg:w-[440px]"
          >
            <label htmlFor="order-lookup-input" className="sr-only">
              Código de pedido o correo del cliente
            </label>
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#73716B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="order-lookup-input"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (searchError) setSearchError(null);
                }}
                placeholder="Código (SA-2026-1042) o correo..."
                className="w-full h-11 pl-10 pr-3.5 text-sm bg-[#F7F7F5] border border-[#E5E4DF] rounded-lg text-[#141413] placeholder:text-[#73716B] focus:outline-none focus:border-[#1B4332] focus:bg-white transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="h-11 px-4 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSearching ? 'Buscando...' : 'Verificar'}
            </button>
          </form>
        </div>

        {searchError && (
          <p
            role="alert"
            className="mb-6 text-sm text-[#7F2323] bg-[#FDF4F4] border border-[#F0D5D5] rounded-lg px-4 py-3"
          >
            {searchError}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Order Detail */}
          <div className="lg:col-span-7">
            {isLoading ? (
              <div className="bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg p-8 text-sm text-[#575652]">
                Cargando pedidos registrados...
              </div>
            ) : selectedOrder ? (
              <OrderStatusCard
                order={selectedOrder}
                onAskInChat={onAskInChat}
              />
            ) : (
              <div className="bg-[#FAFAF8] border border-[#E5E4DF] rounded-lg p-8 text-sm text-[#575652]">
                No hay pedidos disponibles en este momento.
              </div>
            )}
          </div>

          {/* Interactive Orders Directory for quick testing */}
          <div className="lg:col-span-5 border border-[#E5E4DF] rounded-lg overflow-hidden bg-[#FAFAF8]">
            <div className="px-5 py-4 border-b border-[#E5E4DF] bg-white">
              <h3 className="text-sm font-semibold text-[#141413]">
                Pedidos recientes registrados
              </h3>
              <p className="text-xs text-[#575652] mt-0.5">
                Selecciona cualquier pedido para inspeccionar su trazabilidad o
                consultarlo en el asistente.
              </p>
            </div>

            <div className="divide-y divide-[#E5E4DF] max-h-[430px] overflow-y-auto chat-scroll">
              {orders.map((order) => {
                const isSelected = selectedOrder?.code === order.code;
                return (
                  <div
                    key={order.code}
                    className={`px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                      isSelected ? 'bg-white' : 'hover:bg-white/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedOrderCode(order.code)}
                      className="text-left min-w-0 flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] rounded-sm"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`font-mono font-medium tabular-nums ${
                            isSelected ? 'text-[#1B4332]' : 'text-[#141413]'
                          }`}
                        >
                          {order.code}
                        </span>
                        <span aria-hidden="true" className="text-[#8C8A84]">
                          ·
                        </span>
                        <span
                          className={`font-medium truncate ${
                            order.status === 'incidencia'
                              ? 'text-[#9B2C2C]'
                              : order.status === 'entregado' ||
                                  order.status === 'en_transito'
                                ? 'text-[#1B4332]'
                                : 'text-[#575652]'
                          }`}
                        >
                          {order.statusLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#575652] truncate mt-0.5">
                        {order.customerName} · {order.city}
                      </p>
                    </button>

                    <button
                      type="button"
                      aria-label={`Consultar pedido ${order.code} en el chat`}
                      onClick={() =>
                        onAskInChat(
                          `¿Cuál es el estado detallado del pedido ${order.code}?`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] text-xs font-medium text-[#575652] hover:text-[#1B4332] hover:bg-[#ECEBE6]/60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Chat</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
