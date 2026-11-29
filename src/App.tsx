import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CartItem, CoffeeLot, CompanyInfo, GrindOption, Order } from './types';
import { Header } from './components/Header';
import { ChatConcierge } from './components/ChatConcierge';
import { CatalogSection } from './components/CatalogSection';
import { OrderTrackerSection } from './components/OrderTrackerSection';
import { CartDrawer } from './components/CartDrawer';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { ResilientImage } from './components/ResilientImage';
import { AiPolicyModal } from './components/AiPolicyModal';

const HERO_IMAGE = '/src/assets/images/hero_coffee_atelier_1795986161516.jpg';
const ROASTERY_IMAGE = '/src/assets/images/roastery_craft_1795986162742.jpg';
const FAVORITES_STORAGE_KEY = 'sierra_alta_favorite_coffees_v1';

function readStoredFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

const SAMPLE_ORDER_SHORTCUTS = [
  { code: 'SA-2026-1042', label: 'SA-2026-1042 · En tránsito' },
  { code: 'SA-2026-1048', label: 'SA-2026-1048 · En tueste' },
  { code: 'SA-2026-1039', label: 'SA-2026-1039 · Incidencia' },
];

export default function App() {
  const [coffees, setCoffees] = useState<CoffeeLot[]>([]);
  const [company, setCompany] = useState<CompanyInfo | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStoredFavorites()
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [toastNotice, setToastNotice] = useState<{
    message: string;
    actionLabel: string;
    actionTarget: 'cart' | 'favorites';
  } | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<{
    id: number;
    text: string;
  } | null>(null);

  const loadCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/catalog');
      if (!res.ok) return;
      const data = (await res.json()) as {
        coffees?: CoffeeLot[];
        company?: CompanyInfo;
      };
      if (data.coffees) setCoffees(data.coffees);
      if (data.company) setCompany(data.company);
    } catch (err) {
      console.error('Error cargando catálogo:', err);
    }
  }, []);

  const loadOrders = useCallback(async () => {
    try {
      const res = await fetch('/api/orders');
      if (!res.ok) return;
      const data = (await res.json()) as { orders?: Order[] };
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      console.error('Error cargando pedidos:', err);
    } finally {
      setIsLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
    void loadOrders();
  }, [loadCatalog, loadOrders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favoriteIds)
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    function handleStorageSync(event: StorageEvent) {
      if (event.key === FAVORITES_STORAGE_KEY) {
        setFavoriteIds(readStoredFavorites());
      }
    }
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  useEffect(() => {
    if (!toastNotice) return;
    const timer = window.setTimeout(() => setToastNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastNotice]);

  function handleToggleFavorite(coffeeId: string) {
    const coffee = coffees.find((c) => c.id === coffeeId);
    const alreadyFavorite = favoriteIds.includes(coffeeId);

    setFavoriteIds((prev) =>
      prev.includes(coffeeId)
        ? prev.filter((id) => id !== coffeeId)
        : [coffeeId, ...prev]
    );

    if (coffee) {
      setToastNotice({
        message: alreadyFavorite
          ? `${coffee.name} quitado de favoritos`
          : `${coffee.name} guardado en favoritos`,
        actionLabel: 'Ver favoritos',
        actionTarget: 'favorites',
      });
    }
  }

  function handleClearFavorites() {
    setFavoriteIds([]);
  }

  function handleAddToCart(coffee: CoffeeLot, grind: GrindOption) {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.coffee.id === coffee.id && item.grind === grind
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { coffee, grind, quantity: 1 }];
    });
    setToastNotice({
      message: `${coffee.name} (${grind}) agregado a la bolsa`,
      actionLabel: 'Ver bolsa',
      actionTarget: 'cart',
    });
  }

  function handleUpdateCartQuantity(index: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveCartItem(index: number) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  function triggerChatPrompt(text: string) {
    setPendingPrompt({ id: Date.now(), text });
    const el = document.getElementById('asistente');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const favoriteCoffees = favoriteIds
    .map((id) => coffees.find((c) => c.id === id))
    .filter((c): c is CoffeeLot => Boolean(c));

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#141413]">
      <Header
        cartCount={totalCartItems}
        favoritesCount={favoriteCoffees.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />

      {/* Quiet non-blocking feedback toast */}
      {toastNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#141413] text-white px-4 py-3 rounded-lg shadow-md flex items-center gap-4 text-xs sm:text-sm"
        >
          <span>{toastNotice.message}</span>
          <button
            type="button"
            onClick={() => {
              const target = toastNotice.actionTarget;
              setToastNotice(null);
              if (target === 'favorites') {
                setIsFavoritesOpen(true);
              } else {
                setIsCartOpen(true);
              }
            }}
            className="font-medium underline underline-offset-4 text-white/90 hover:text-white whitespace-nowrap cursor-pointer"
          >
            {toastNotice.actionLabel}
          </button>
        </div>
      )}

      <main className="flex-1">
        {/* Section 1: Hero & Interactive Conversational Concierge */}
        <section
          id="asistente"
          className="py-10 lg:py-14 scroll-mt-16"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Editorial & Quick Order Access Column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#575652]">
                    Tostaduría de comercio directo · Medellín, Colombia
                  </p>
                  <h1 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.25rem)] leading-[1.1] font-semibold tracking-tight text-[#141413]">
                    Café de origen único y estado de tu pedido al instante
                  </h1>
                  <p className="mt-4 text-[15px] text-[#575652] leading-relaxed max-w-[46ch]">
                    Consulta perfiles de taza, recetas por método de extracción
                    o verifica en tiempo real en qué fase de tueste y entrega se
                    encuentra tu pedido con nuestro asistente.
                  </p>

                  {/* Quick clickable order verification triggers */}
                  <div className="mt-6 pt-5 border-t border-[#E5E4DF]">
                    <p className="text-xs text-[#73716B] mb-2.5">
                      Prueba consultar un pedido registrado
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SAMPLE_ORDER_SHORTCUTS.map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() =>
                            triggerChatPrompt(
                              `¿Cuál es el estado actual del pedido ${item.code}?`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#141413] bg-white border border-[#E5E4DF] hover:border-[#1B4332] hover:text-[#1B4332] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span className="font-mono tabular-nums">
                            {item.code}
                          </span>
                          <span aria-hidden="true" className="text-[#8C8A84]">
                            ·
                          </span>
                          <span className="text-[#575652]">
                            {item.label.split(' · ')[1]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Editorial Atelier Photo Card */}
                <div className="rounded-xl overflow-hidden border border-[#E5E4DF] bg-[#ECEBE6]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Barra de extracción artesanal en Sierra Alta Tostadores"
                    fallbackTitle="Sierra Alta Tostadores"
                    className="w-full aspect-[16/9] object-cover"
                  />
                </div>
              </div>

              {/* Right Focal Anchor: Live Chatbot Concierge */}
              <div className="lg:col-span-7">
                <ChatConcierge
                  externalPrompt={pendingPrompt}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                  onOrdersMutated={() => {
                    void loadOrders();
                  }}
                  onQuickAddCoffee={handleAddToCart}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Specialty Coffee Catalog */}
        <CatalogSection
          coffees={coffees}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onOpenFavorites={() => setIsFavoritesOpen(true)}
          onAddToCart={handleAddToCart}
          onAskAboutCoffee={(coffee) =>
            triggerChatPrompt(
              `Cuéntame más sobre ${coffee.name}: notas de cata, qué molienda recomiendas y cómo prepararlo en casa.`
            )
          }
        />

        {/* Section 3: Direct Order Verification & Live Orders Board */}
        <OrderTrackerSection
          orders={orders}
          isLoading={isLoadingOrders}
          onAskInChat={triggerChatPrompt}
        />

        {/* Section 4: Roastery Craftsmanship & Verified Company Info */}
        <section
          id="tostaduria"
          className="py-16 lg:py-20 border-t border-[#E5E4DF] scroll-mt-16"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E5E4DF] bg-[#ECEBE6]">
                <ResilientImage
                  src={ROASTERY_IMAGE}
                  alt="Granos recién tostados enfriando en la tostaduría de Sierra Alta"
                  fallbackTitle="Tostaduría Sierra Alta"
                  className="w-full aspect-[4/3] lg:h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs font-medium text-[#575652] mb-2">
                    Nuestra tostaduría · Desde {company?.foundedYear ?? 2019}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
                    Trazabilidad completa desde la finca hasta tu taza
                  </h2>
                  <p className="mt-4 text-[15px] text-[#575652] leading-relaxed max-w-[60ch]">
                    {company?.freshnessPolicy ??
                      'Cada micro-lote se tuesta bajo pedido en nuestra Loring S15 de convección limpia y se despacha en un máximo de 72 horas.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E4DF]">
                  <div>
                    <h3 className="text-sm font-semibold text-[#141413]">
                      01. Jornadas de tueste
                    </h3>
                    <p className="mt-1.5 text-xs text-[#575652] leading-relaxed">
                      Martes y viernes en lotes pequeños. Pedidos antes de las
                      14:00 entran en la siguiente tanda.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#141413]">
                      02. Envíos con seguimiento
                    </h3>
                    <p className="mt-1.5 text-xs text-[#575652] leading-relaxed">
                      Estándar en 2–4 días hábiles (gratis desde $45.00 USD) y
                      Express internacional vía DHL en 24–48h.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#141413]">
                      03. Suscripción y mayoristas
                    </h3>
                    <p className="mt-1.5 text-xs text-[#575652] leading-relaxed">
                      12% de descuento en suscripción mensual y suministro
                      calibrado para cafeterías desde 8 kg/mes.
                    </p>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      triggerChatPrompt(
                        '¿Cómo funcionan las suscripciones mensuales y los planes mayoristas para cafeterías?'
                      )
                    }
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>
                      Preguntar al asistente sobre suscripciones o compras al
                      por mayor
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E4DF] bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#575652]">
          <div>
            <span className="font-display text-sm font-semibold text-[#141413]">
              Sierra Alta Tostadores
            </span>
            <span className="mx-2 text-[#C8C6BE]" aria-hidden="true">
              ·
            </span>
            <span>
              {company?.headquarters ?? 'Barrio Manila, Medellín, Colombia'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPolicyOpen(true)}
              className="text-[#1B4332] font-medium hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Política Corporativa de IA
            </button>
            <span className="text-[#C8C6BE]" aria-hidden="true">
              ·
            </span>
            <span>{company?.email ?? 'hola@sierraaltatostadores.com'}</span>
            <span className="text-[#C8C6BE]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {company?.phone ?? '+57 (604) 520 8419'}
            </span>
          </div>
        </div>
      </footer>

      <AiPolicyModal
        isOpen={isPolicyOpen}
        onClose={() => setIsPolicyOpen(false)}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        favoriteCoffees={favoriteCoffees}
        onClose={() => setIsFavoritesOpen(false)}
        onToggleFavorite={handleToggleFavorite}
        onClearFavorites={handleClearFavorites}
        onAddToCart={handleAddToCart}
        onAskAboutCoffee={(coffee) =>
          triggerChatPrompt(
            `Cuéntame más sobre ${coffee.name}: notas de cata, qué molienda recomiendas y cómo prepararlo en casa.`
          )
        }
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onOrderCreated={() => {
          void loadOrders();
          void loadCatalog();
        }}
        onVerifyOrderInChat={(orderCode) =>
          triggerChatPrompt(
            `Acabo de realizar el pedido ${orderCode}. ¿Puedes confirmar su estado y fecha estimada de tueste y entrega?`
          )
        }
      />
    </div>
  );
}
