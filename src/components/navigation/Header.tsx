import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { categories } from '../../data/categories';
import { cn } from '../../utils/format';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isHome = location.pathname === '/';
  const isCollections = location.pathname === '/collections';
  const currentCat = searchParams.get('category') ?? 'all';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overlayMode = isHome && !scrolled;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        overlayMode
          ? 'border-b border-white/15 bg-gradient-to-b from-black/55 via-black/22 to-transparent text-white'
          : 'border-b border-[#E0E0E0] bg-white text-[#1B1B1B]'
      )}
    >
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 sm:px-6 md:h-14 lg:px-8">
        {/* Left: Crisp square logo mark + wordmark */}
        <Link
          to="/"
          id="brand-logo-link"
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
        >
          <span
            className={cn(
              'flex h-7 w-7 items-center justify-center text-[11px] font-bold tracking-tight transition-colors',
              overlayMode ? 'bg-white text-black' : 'bg-black text-white'
            )}
          >
            MH
          </span>
          <span className="text-[13px] font-bold uppercase tracking-[0.14em] sm:text-[14px]">
            Mộc Hoa
          </span>
        </Link>

        {/* Center: Horizontal Category Tabs (Uniqlo desktop signature) */}
        <nav
          aria-label="Danh mục chính"
          className="hidden h-full items-center gap-1 lg:flex"
        >
          <Link
            to="/collections"
            className={cn(
              'relative flex h-full items-center px-3.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-opacity hover:opacity-100',
              isCollections && currentCat === 'all' ? 'opacity-100' : 'opacity-80'
            )}
          >
            Tất cả
            {isCollections && currentCat === 'all' && (
              <span
                className={cn(
                  'absolute inset-x-3 bottom-0 h-[2px]',
                  overlayMode ? 'bg-white' : 'bg-black'
                )}
              />
            )}
          </Link>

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

        {/* Right: Utility links + Search + Booking CTA */}
        <div className="hidden items-center gap-5 md:flex">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              cn(
                'text-[12px] font-medium tracking-[0.02em] transition-opacity hover:opacity-100',
                isActive ? 'underline underline-offset-4 opacity-100' : 'opacity-80'
              )
            }
          >
            Về chúng tôi
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              cn(
                'text-[12px] font-medium tracking-[0.02em] transition-opacity hover:opacity-100',
                isActive ? 'underline underline-offset-4 opacity-100' : 'opacity-80'
              )
            }
          >
            Liên hệ
          </NavLink>

          <button
            id="header-search-btn"
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm mẫu hoa"
            className="flex h-8 w-8 items-center justify-center transition-opacity hover:opacity-70"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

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

        {/* Mobile minimal right action */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/booking"
            className={cn(
              'inline-flex h-7 items-center px-3 text-[10px] font-semibold uppercase tracking-[0.08em]',
              overlayMode ? 'bg-white text-black' : 'bg-black text-white'
            )}
          >
            Đặt hoa
          </Link>
        </div>
      </div>
    </header>
  );
}
