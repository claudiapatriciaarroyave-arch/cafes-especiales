import { Heart, MessageSquare, Plus, Trash2, X } from 'lucide-react';
import type { CoffeeLot, GrindOption } from '../types';
import { ResilientImage } from './ResilientImage';

interface FavoritesDrawerProps {
  isOpen: boolean;
  favoriteCoffees: CoffeeLot[];
  onClose: () => void;
  onToggleFavorite: (coffeeId: string) => void;
  onClearFavorites: () => void;
  onAddToCart: (coffee: CoffeeLot, grind: GrindOption) => void;
  onAskAboutCoffee: (coffee: CoffeeLot) => void;
}

export function FavoritesDrawer({
  isOpen,
  favoriteCoffees,
  onClose,
  onToggleFavorite,
  onClearFavorites,
  onAddToCart,
  onAskAboutCoffee,
}: FavoritesDrawerProps) {
  if (!isOpen) return null;

  function handleAddAllToCart() {
    for (const coffee of favoriteCoffees) {
      onAddToCart(coffee, 'Grano entero');
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorites-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col border-r border-[#E5E4DF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E4DF] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="favorites-drawer-title"
              className="font-display text-lg font-semibold text-[#141413]"
            >
              Cafés favoritos
            </h2>
            <p className="text-xs text-[#575652]">
              <span className="font-mono tabular-nums">
                {favoriteCoffees.length}
              </span>{' '}
              {favoriteCoffees.length === 1
                ? 'lote guardado en este dispositivo'
                : 'lotes guardados en este dispositivo'}
            </p>
          </div>

          <button
            type="button"
            aria-label="Cerrar menú lateral de favoritos"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#575652] hover:text-[#141413] hover:bg-[#F7F7F5] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dedicated Favorites List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 chat-scroll">
          {favoriteCoffees.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <div className="w-11 h-11 mx-auto rounded-lg bg-[#F7F7F5] border border-[#E5E4DF] flex items-center justify-center text-[#575652]">
                <Heart className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <p className="text-sm font-medium text-[#141413]">
                Aún no tienes cafés favoritos
              </p>
              <p className="text-xs text-[#575652] max-w-xs mx-auto leading-relaxed">
                Marca cualquier micro-lote del catálogo o desde las
                recomendaciones del asistente para guardarlo en tu lista local.
              </p>
              <div className="pt-2">
                <a
                  href="#catalogo"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap"
                >
                  Explorar micro-lotes
                </a>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E4DF]">
              {favoriteCoffees.map((coffee) => (
                <li key={coffee.id} className="py-4 first:pt-0 space-y-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-20 h-16 rounded-md overflow-hidden border border-[#E5E4DF] bg-[#ECEBE6] shrink-0">
                      <ResilientImage
                        src={coffee.imageUrl}
                        alt={coffee.name}
                        fallbackTitle={coffee.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-[#73716B] truncate">
                            {coffee.region} · {coffee.process} ·{' '}
                            <span className="font-mono tabular-nums">
                              {coffee.scaScore} SCA
                            </span>
                          </p>
                          <h3 className="font-display text-sm font-semibold text-[#141413] truncate mt-0.5">
                            {coffee.name}
                          </h3>
                        </div>

                        <button
                          type="button"
                          aria-label={`Quitar ${coffee.name} de favoritos`}
                          onClick={() => onToggleFavorite(coffee.id)}
                          className="p-1.5 text-[#73716B] hover:text-[#9B2C2C] hover:bg-[#FDF4F4] rounded-md transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-xs text-[#575652] truncate mt-1">
                        {coffee.tastingNotes.join(' · ')}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-medium text-[#141413] tabular-nums">
                          ${coffee.priceUsd.toFixed(2)} USD
                        </span>
                        <span className="text-[11px] text-[#73716B]">
                          {coffee.weightGrams}g · {coffee.roastLevel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(coffee, 'Grano entero')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                      <span>Agregar a bolsa</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onAskAboutCoffee(coffee);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#141413] bg-[#F7F7F5] hover:bg-[#ECEBE6] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#575652] shrink-0" />
                      <span>Consultar</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {favoriteCoffees.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E5E4DF] bg-[#FAFAF8] flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={onClearFavorites}
              className="px-3 py-2 min-h-[40px] text-xs font-medium text-[#575652] hover:text-[#9B2C2C] transition-colors whitespace-nowrap cursor-pointer"
            >
              Limpiar lista
            </button>

            <button
              type="button"
              onClick={handleAddAllToCart}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Agregar todos a bolsa</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
