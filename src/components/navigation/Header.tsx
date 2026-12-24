import { Heart, Search } from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useWishlist } from '../../hooks/useWishlist';
import { categories } from '../../data/categories';
import { assetUrl, cn } from '../../utils/format';

interface HeaderProps {
  onOpenSearch: () => void;
}

interface WishlistIconLinkProps {
  id: string;
  count: number;
  active: boolean;
  overlayMode: boolean;
  compact?: boolean;
}

function WishlistIconLink({
  id,
  count,
  active,
  overlayMode,
  compact = false,
}: WishlistIconLinkProps) {
  return (
    <Link
      to="/wishlist"
      id={id}
      aria-label={
        count > 0 ? `Danh sách yêu thích (${count})` : 'Danh sách yêu thích'
      }
      className={cn(
        'relative flex items-center justify-center transition-opacity hover:opacity-70',
        compact ? 'h-7 w-7' : 'h-8 w-8'
      )}
    >
      <Heart
        className={cn(
          compact ? 'h-[17px] w-[17px]' : 'h-[18px] w-[18px]',
          active && 'fill-current'
        )}
        strokeWidth={1.75}
      />
      {count > 0 && (
        <span
          className={cn(
            'absolute -right-0.5 flex items-center justify-center rounded-full px-1 text-[9px] font-bold leading-none',
            compact ? '-top-0.5 h-3.5 min-w-3.5' : 'top-0 h-4 min-w-4',
            overlayMode ? 'bg-white text-black' : 'bg-black text-white'
          )}
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  );
}

export function Header({ onOpenSearch }: HeaderProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isHome = location.pathname === '/';
  const isCollections = location.pathname === '/collections';
  const isWishlist = location.pathname === '/wishlist';
  const currentCat = searchParams.get('category') ?? 'all';
  const { count: wishlistCount } = useWishlist();

  const overlayMode = isHome;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        overlayMode
          ? 'bg-gradient-to-b from-black/55 via-black/22 to-transparent text-white'
          : 'border-b border-[#E0E0E0] bg-white text-[#1B1B1B]'
      )}
    >
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 sm:px-6 md:h-14 lg:px-8">
        {/* Left: Brand logo mark + wordmark */}
        <Link
          to="/"
          id="brand-logo-link"
          className="flex shrink-0 items-center gap-2 focus-visible:outline-none"
        >
          <img
            src={assetUrl(overlayMode ? '/images/logo.webp' : '/images/logo-dark.png')}
            alt=""
            className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9"
          />
          <span className="text-[13px] tracking-[0.1em] sm:text-[14px]">
            Uyn Uyn
          </span>
        </Link>

        {/* Center: Horizontal Category Tabs (Uniqlo desktop signature) */}
        <nav
          aria-label="Danh mục chính"
          className="hidden h-full items-center gap-1 lg:flex"
        >
          {categories.map((cat) => {
            const active = isCollections && currentCat === cat.id;
            return (
              <Link
                key={cat.id}
                to={`/collections?category=${cat.id}`}
                className={cn(
                  'relative flex h-full items-center px-3.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-opacity hover:opacity-100',
                  active ? 'opacity-100' : 'opacity-80'
                )}
              >
                {cat.name.replace(/^Hoa\s+/i, '')}
                {active && (
                  <span
                    className={cn(
                      'absolute inset-x-3 bottom-0 h-[2px]',
                      overlayMode ? 'bg-white' : 'bg-black'
                    )}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            id="header-search-btn"
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm mẫu hoa"
            className="flex h-8 w-8 items-center justify-center transition-opacity hover:opacity-70"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

          <WishlistIconLink
            id="header-wishlist-btn"
            count={wishlistCount}
            active={isWishlist}
            overlayMode={overlayMode}
          />
          <Link
            to="/booking"
            id="header-cta-booking"
            className={cn(
              'inline-flex h-8 items-center justify-center px-4 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors',
              overlayMode
                ? 'bg-white text-black hover:bg-[#EAEAEA]'
                : 'bg-black text-white hover:bg-[#333333]'
            )}
          >
            Đặt hoa
          </Link>
        </div>
      </div>
    </header>
  );
}
