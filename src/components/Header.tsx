import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  favoritesCount: number;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
}

export function Header({
  cartCount,
  favoritesCount,
  onOpenCart,
  onOpenFavorites,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#E5E4DF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#asistente"
          className="font-display text-xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] rounded-sm"
        >
          Sierra Alta
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575652]"
        >
          <a
            href="#asistente"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Asistente
          </a>
          <a
            href="#catalogo"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Catálogo
          </a>
          <a
            href="#pedidos"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Pedidos
          </a>
          <a
            href="#tostaduria"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Tostaduría
          </a>
          <button
            type="button"
            onClick={onOpenFavorites}
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Favoritos
            {favoritesCount > 0 && (
              <span className="ml-1 font-mono text-xs tabular-nums text-[#1B4332]">
                ({favoritesCount})
              </span>
            )}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] active:scale-[0.99] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Bolsa</span>
            <span className="font-mono text-xs tabular-nums opacity-90">
              ({cartCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
