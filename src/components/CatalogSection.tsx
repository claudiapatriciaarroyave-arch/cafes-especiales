import { useState } from 'react';
import { Heart, MessageSquare, Plus, X } from 'lucide-react';
import type { CoffeeLot, CoffeeProcess, GrindOption } from '../types';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  coffees: CoffeeLot[];
  favoriteIds: string[];
  onToggleFavorite: (coffeeId: string) => void;
  onOpenFavorites: () => void;
  onAddToCart: (coffee: CoffeeLot, grind: GrindOption) => void;
  onAskAboutCoffee: (coffee: CoffeeLot) => void;
}

const GRIND_OPTIONS: GrindOption[] = [
  'Grano entero',
  'Filtro V60 / Chemex',
  'Prensa francesa',
  'Espresso',
];

const FILTER_OPTIONS: Array<'Todos' | CoffeeProcess> = [
  'Todos',
  'Lavado',
  'Natural',
  'Descafeinado',
  'Reserva',
];

export function CatalogSection({
  coffees,
  favoriteIds,
  onToggleFavorite,
  onOpenFavorites,
  onAddToCart,
  onAskAboutCoffee,
}: CatalogSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<'Todos' | CoffeeProcess>(
    'Todos'
  );
  const [activeCoffee, setActiveCoffee] = useState<CoffeeLot | null>(null);
  const [selectedGrind, setSelectedGrind] =
    useState<GrindOption>('Grano entero');
  const [reserveGrind, setReserveGrind] =
    useState<GrindOption>('Grano entero');

  const reserveCoffee = coffees.find((c) => c.isReserve);
  const standardCoffees = coffees.filter((c) => !c.isReserve);

  const visibleGridCoffees =
    selectedFilter === 'Todos'
      ? standardCoffees
      : coffees.filter((c) => c.process === selectedFilter);

  function openDetail(coffee: CoffeeLot) {
    setSelectedGrind('Grano entero');
    setActiveCoffee(coffee);
  }

  return (
    <section
      id="catalogo"
      className="py-16 lg:py-20 border-t border-[#E5E4DF] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#575652] mb-2">
              Cosecha de temporada · Tueste martes y viernes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
              Micro-lotes de origen único
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filtrar cafés por proceso"
              className="flex items-center gap-1 p-1 bg-[#ECEBE6] rounded-lg overflow-x-auto max-w-full"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(option)}
                    className={`px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-[#575652] hover:text-[#141413]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenFavorites}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#141413] bg-white border border-[#E5E4DF] hover:border-[#1B4332] hover:text-[#1B4332] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Heart
                className={`w-3.5 h-3.5 shrink-0 ${
                  favoriteIds.length > 0
                    ? 'fill-[#1B4332] text-[#1B4332]'
                    : 'text-[#575652]'
                }`}
              />
              <span>Favoritos</span>
              <span className="font-mono tabular-nums text-[#575652]">
                ({favoriteIds.length})
              </span>
            </button>
          </div>
        </div>

        {/* Flagship Reserve Spotlight (shown on 'Todos') */}
        {selectedFilter === 'Todos' && reserveCoffee && (
          <article className="mb-12 bg-white border border-[#E5E4DF] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 bg-[#ECEBE6] relative">
              <ResilientImage
                src={reserveCoffee.imageUrl}
                alt={`${reserveCoffee.name} — ${reserveCoffee.region}`}
                fallbackTitle={reserveCoffee.name}
                className="w-full aspect-[4/3] lg:h-full object-cover"
              />
              <button
                type="button"
                aria-pressed={favoriteIds.includes(reserveCoffee.id)}
                aria-label={
                  favoriteIds.includes(reserveCoffee.id)
                    ? `Quitar ${reserveCoffee.name} de favoritos`
                    : `Guardar ${reserveCoffee.name} en favoritos`
                }
                onClick={() => onToggleFavorite(reserveCoffee.id)}
                className="absolute top-3.5 right-3.5 w-10 h-10 flex items-center justify-center rounded-lg bg-white/92 hover:bg-white border border-[#E5E4DF] text-[#141413] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favoriteIds.includes(reserveCoffee.id)
                      ? 'fill-[#1B4332] text-[#1B4332]'
                      : 'text-[#575652]'
                  }`}
                />
              </button>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#575652]">
                  <span className="font-medium text-[#1B4332]">
                    Edición Reserva
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{reserveCoffee.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{reserveCoffee.altitude}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {reserveCoffee.scaScore} SCA
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                  {reserveCoffee.name}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#575652] leading-relaxed">
                  {reserveCoffee.description}
                </p>

                <div className="mt-5 pt-5 border-t border-[#E5E4DF] grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-[#73716B]">Notas sensoriales</p>
                    <p className="mt-1 text-[#141413] font-medium">
                      {reserveCoffee.tastingNotes.join(', ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#73716B]">Proceso y finca</p>
                    <p className="mt-1 text-[#141413] font-medium">
                      {reserveCoffee.farm} · {reserveCoffee.varietal}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <label
                      htmlFor="reserve-grind"
                      className="block text-xs text-[#575652] mb-1.5"
                    >
                      Molienda
                    </label>
                    <select
                      id="reserve-grind"
                      value={reserveGrind}
                      onChange={(e) =>
                        setReserveGrind(e.target.value as GrindOption)
                      }
                      className="h-10 px-3 text-xs font-medium bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332]"
                    >
                      {GRIND_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-[#73716B]">
                      Bolsa {reserveCoffee.weightGrams}g ·{' '}
                      <span className="font-mono tabular-nums">
                        {reserveCoffee.stock} disponibles
                      </span>
                    </p>
                    <p className="font-mono text-xl font-medium text-[#141413] tabular-nums">
                      ${reserveCoffee.priceUsd.toFixed(2)} USD
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onAddToCart(reserveCoffee, reserveGrind)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Agregar a la bolsa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onAskAboutCoffee(reserveCoffee)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#141413] bg-[#F7F7F5] hover:bg-[#ECEBE6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-[#575652]" />
                    <span>Consultar receta en el chat</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 3-Column Uniform Featured Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleGridCoffees.map((coffee) => (
            <article
              key={coffee.id}
              className="group bg-white border border-[#E5E4DF] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative bg-[#ECEBE6] overflow-hidden">
                <button
                  type="button"
                  onClick={() => openDetail(coffee)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B4332]"
                >
                  <ResilientImage
                    src={coffee.imageUrl}
                    alt={`${coffee.name} — ${coffee.region}`}
                    fallbackTitle={coffee.name}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <button
                  type="button"
                  aria-pressed={favoriteIds.includes(coffee.id)}
                  aria-label={
                    favoriteIds.includes(coffee.id)
                      ? `Quitar ${coffee.name} de favoritos`
                      : `Guardar ${coffee.name} en favoritos`
                  }
                  onClick={() => onToggleFavorite(coffee.id)}
                  className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-lg bg-white/92 hover:bg-white border border-[#E5E4DF] text-[#141413] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favoriteIds.includes(coffee.id)
                        ? 'fill-[#1B4332] text-[#1B4332]'
                        : 'text-[#575652]'
                    }`}
                  />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#73716B]">
                    <span>{coffee.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{coffee.process}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {coffee.scaScore} SCA
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDetail(coffee)}
                    className="mt-1.5 text-left block w-full cursor-pointer"
                  >
                    <h3 className="font-display text-lg font-semibold text-[#141413] group-hover:text-[#1B4332] transition-colors">
                      {coffee.name}
                    </h3>
                  </button>

                  <p className="mt-1.5 text-xs text-[#575652] leading-relaxed">
                    {coffee.tastingNotes.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E4DF] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-base font-medium text-[#141413] tabular-nums">
                      ${coffee.priceUsd.toFixed(2)}
                    </p>
                    <p className="text-[11px] text-[#73716B]">
                      {coffee.weightGrams}g · Tueste {coffee.roastLevel.toLowerCase()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openDetail(coffee)}
                      className="px-3 py-2 min-h-[38px] text-xs font-medium text-[#575652] hover:text-[#141413] hover:bg-[#F7F7F5] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ficha
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(coffee, 'Grano entero')}
                      className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[38px] text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Agregar</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Detail Modal (Contiguous Purchase Module) */}
      {activeCoffee && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-title"
          onClick={() => setActiveCoffee(null)}
        >
          <div
            className="bg-white border border-[#E5E4DF] rounded-xl max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-5 bg-[#ECEBE6]">
              <ResilientImage
                src={activeCoffee.imageUrl}
                alt={activeCoffee.name}
                fallbackTitle={activeCoffee.name}
                className="w-full aspect-[4/3] md:h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#575652]">
                      {activeCoffee.region} · {activeCoffee.altitude} ·{' '}
                      <span className="font-mono tabular-nums">
                        {activeCoffee.scaScore} SCA
                      </span>
                    </p>
                    <h3
                      id="pdp-title"
                      className="mt-1 font-display text-2xl font-semibold text-[#141413]"
                    >
                      {activeCoffee.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    aria-label="Cerrar ficha técnica"
                    onClick={() => setActiveCoffee(null)}
                    className="p-2 text-[#575652] hover:text-[#141413] hover:bg-[#F7F7F5] rounded-md cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-3 text-sm text-[#575652] leading-relaxed">
                  {activeCoffee.description}
                </p>

                <dl className="mt-4 pt-4 border-t border-[#E5E4DF] grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-[#73716B]">Finca y productor</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">
                      {activeCoffee.farm} · {activeCoffee.producer}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#73716B]">Proceso</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">
                      {activeCoffee.processDetail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#73716B]">Notas de cata</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">
                      {activeCoffee.tastingNotes.join(', ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#73716B]">Receta recomendada</dt>
                    <dd className="text-[#141413] font-mono tabular-nums mt-0.5">
                      {activeCoffee.brewRecipe.dose} /{' '}
                      {activeCoffee.brewRecipe.water} ·{' '}
                      {activeCoffee.brewRecipe.temperature}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-[#E5E4DF] space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div className="flex-1">
                    <label
                      htmlFor="pdp-grind"
                      className="block text-xs text-[#575652] mb-1.5"
                    >
                      Tipo de molienda
                    </label>
                    <select
                      id="pdp-grind"
                      value={selectedGrind}
                      onChange={(e) =>
                        setSelectedGrind(e.target.value as GrindOption)
                      }
                      className="w-full h-10 px-3 text-xs font-medium bg-[#F7F7F5] border border-[#E5E4DF] rounded-md text-[#141413] focus:outline-none focus:border-[#1B4332]"
                    >
                      {GRIND_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs text-[#73716B]">
                      {activeCoffee.weightGrams}g · En stock ({activeCoffee.stock})
                    </p>
                    <p className="font-mono text-xl font-medium text-[#141413] tabular-nums">
                      ${activeCoffee.priceUsd.toFixed(2)} USD
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(activeCoffee, selectedGrind);
                      setActiveCoffee(null);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Agregar a la bolsa</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={favoriteIds.includes(activeCoffee.id)}
                    aria-label={
                      favoriteIds.includes(activeCoffee.id)
                        ? `Quitar ${activeCoffee.name} de favoritos`
                        : `Guardar ${activeCoffee.name} en favoritos`
                    }
                    onClick={() => onToggleFavorite(activeCoffee.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-sm font-medium text-[#141413] bg-white border border-[#E5E4DF] hover:border-[#1B4332] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favoriteIds.includes(activeCoffee.id)
                          ? 'fill-[#1B4332] text-[#1B4332]'
                          : 'text-[#575652]'
                      }`}
                    />
                    <span>
                      {favoriteIds.includes(activeCoffee.id)
                        ? 'Guardado'
                        : 'Favorito'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const target = activeCoffee;
                      setActiveCoffee(null);
                      onAskAboutCoffee(target);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#141413] bg-[#F7F7F5] hover:bg-[#ECEBE6] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-[#575652]" />
                    <span>Preguntar al chat</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
