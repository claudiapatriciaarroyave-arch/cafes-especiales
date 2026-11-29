import { useState } from 'react';
import { CheckCircle2, MessageSquare, Minus, Plus, Trash2, X } from 'lucide-react';
import type { CartItem, Order } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOrderCreated: (order: Order) => void;
  onVerifyOrderInChat: (orderCode: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 45.0;
const STANDARD_SHIPPING_COST = 5.0;
const EXPRESS_SHIPPING_COST = 11.0;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onVerifyOrderInChat,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'Estándar' | 'Express'>(
    'Estándar'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.coffee.priceUsd * item.quantity,
    0
  );
  const qualifiesFreeStandard = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost =
    items.length === 0
      ? 0
      : shippingMethod === 'Express'
        ? EXPRESS_SHIPPING_COST
        : qualifiesFreeStandard
          ? 0
          : STANDARD_SHIPPING_COST;
  const total = subtotal + shippingCost;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          city,
          address,
          shippingMethod,
          items: items.map((item) => ({
            coffeeId: item.coffee.id,
            grind: item.grind,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await res.json()) as { order?: Order; error?: string };
      if (!res.ok || !data.order) {
        throw new Error(data.error || 'No fue posible registrar tu pedido.');
      }

      setCreatedOrder(data.order);
      onOrderCreated(data.order);
      onClearCart();
      setCustomerName('');
      setCustomerEmail('');
      setCity('');
      setAddress('');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error al procesar el pedido.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleClose() {
    setCreatedOrder(null);
    setError(null);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E5E4DF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E4DF] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-semibold text-[#141413]"
            >
              Bolsa de compra
            </h2>
            <p className="text-xs text-[#575652]">
              Tueste bajo pedido · Envío estándar gratis desde $45.00
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar bolsa"
            onClick={handleClose}
            className="p-2 text-[#575652] hover:text-[#141413] hover:bg-[#F7F7F5] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 chat-scroll">
          {createdOrder ? (
            <div className="space-y-5">
              <div className="bg-[#F4F8F5] border border-[#1B4332]/20 rounded-lg p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#1B4332] font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Pedido {createdOrder.code} confirmado</span>
                </div>
                <p className="text-xs text-[#292826] leading-relaxed">
                  {createdOrder.lastUpdate}
                </p>
                <p className="text-xs text-[#575652]">
                  Entrega estimada:{' '}
                  <span className="font-mono text-[#141413] tabular-nums">
                    {createdOrder.estimatedDelivery}
                  </span>
                </p>
              </div>

              <div className="border-t border-[#E5E4DF] pt-4 space-y-2 text-xs">
                <p className="text-[#73716B]">Resumen del recibo</p>
                {createdOrder.items.map((item, idx) => (
                  <div
                    key={`${item.coffeeId}-${idx}`}
                    className="flex justify-between gap-2 text-[#141413]"
                  >
                    <span>
                      {item.quantity}x {item.coffeeName} ({item.grind})
                    </span>
                    <span className="font-mono tabular-nums">
                      ${(item.unitPriceUsd * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-[#E5E4DF] font-medium text-sm text-[#141413]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">
                    ${createdOrder.totalUsd.toFixed(2)} USD
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const code = createdOrder.code;
                  handleClose();
                  onVerifyOrderInChat(code);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Verificar estado de {createdOrder.code} en el chat</span>
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-medium text-[#141413]">
                Tu bolsa está vacía
              </p>
              <p className="text-xs text-[#575652] max-w-xs mx-auto leading-relaxed">
                Agrega uno de nuestros micro-lotes del catálogo o desde las
                recomendaciones del asistente para simular un pedido real y
                rastrear su estado.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free shipping note */}
              <div className="text-xs text-[#575652] bg-[#F7F7F5] px-3.5 py-2.5 rounded-md">
                {qualifiesFreeStandard ? (
                  <span className="text-[#1B4332] font-medium">
                    Tu pedido califica para envío estándar gratuito.
                  </span>
                ) : (
                  <span>
                    Agrega{' '}
                    <span className="font-mono font-medium text-[#141413] tabular-nums">
                      ${remainingForFree.toFixed(2)} USD
                    </span>{' '}
                    más para obtener envío estándar gratis.
                  </span>
                )}
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#E5E4DF]">
                {items.map((item, idx) => (
                  <li
                    key={`${item.coffee.id}-${item.grind}`}
                    className="py-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#141413] truncate">
                        {item.coffee.name}
                      </p>
                      <p className="text-xs text-[#575652] mt-0.5">
                        {item.grind} · {item.coffee.weightGrams}g
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <div className="inline-flex items-center border border-[#E5E4DF] rounded-md">
                          <button
                            type="button"
                            aria-label="Disminuir cantidad"
                            onClick={() => onUpdateQuantity(idx, -1)}
                            className="w-8 h-8 flex items-center justify-center text-[#575652] hover:text-[#141413] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs tabular-nums text-[#141413]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Aumentar cantidad"
                            onClick={() => onUpdateQuantity(idx, 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#575652] hover:text-[#141413] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label="Eliminar artículo"
                          onClick={() => onRemoveItem(idx)}
                          className="p-1.5 text-[#73716B] hover:text-[#9B2C2C] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="font-mono text-sm font-medium text-[#141413] tabular-nums shrink-0">
                      ${(item.coffee.priceUsd * item.quantity).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Shipping & Checkout Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="pt-4 border-t border-[#E5E4DF] space-y-3.5"
              >
                <p className="text-sm font-semibold text-[#141413]">
                  Datos para el pedido y seguimiento
                </p>

                <div>
                  <label
                    htmlFor="chk-name"
                    className="block text-xs text-[#575652] mb-1"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Laura Gómez"
                    className="w-full h-10 px-3 text-sm bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chk-email"
                    className="block text-xs text-[#575652] mb-1"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="laura.gomez@ejemplo.com"
                    className="w-full h-10 px-3 text-sm bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="chk-city"
                      className="block text-xs text-[#575652] mb-1"
                    >
                      Ciudad
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Bogotá"
                      className="w-full h-10 px-3 text-sm bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="chk-shipping"
                      className="block text-xs text-[#575652] mb-1"
                    >
                      Tipo de envío
                    </label>
                    <select
                      id="chk-shipping"
                      value={shippingMethod}
                      onChange={(e) =>
                        setShippingMethod(
                          e.target.value as 'Estándar' | 'Express'
                        )
                      }
                      className="w-full h-10 px-2.5 text-xs font-medium bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332]"
                    >
                      <option value="Estándar">
                        Estándar ({qualifiesFreeStandard ? 'Gratis' : '$5.00'})
                      </option>
                      <option value="Express">Express ($11.00)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="chk-address"
                    className="block text-xs text-[#575652] mb-1"
                  >
                    Dirección de entrega
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Calle 85 #12-30, Apto 401"
                    className="w-full h-10 px-3 text-sm bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332] focus:bg-white"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#9B2C2C]">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer Totals & Submit */}
        {!createdOrder && items.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E5E4DF] bg-[#FAFAF8] space-y-3 shrink-0">
            <div className="space-y-1 text-xs text-[#575652]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#141413]">
                  ${subtotal.toFixed(2)} USD
                </span>
              </div>
              <div className="flex justify-between">
                <span>Envío ({shippingMethod})</span>
                <span className="font-mono tabular-nums text-[#141413]">
                  {shippingCost === 0
                    ? 'Gratis'
                    : `$${shippingCost.toFixed(2)} USD`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5E4DF] text-sm font-semibold text-[#141413]">
                <span>Total</span>
                <span className="font-mono tabular-nums">
                  ${total.toFixed(2)} USD
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              {isSubmitting
                ? 'Confirmando pedido...'
                : 'Confirmar pedido y generar código'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
