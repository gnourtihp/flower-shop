import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, ChevronRight, Heart, Home, Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { categories } from '../../data/categories';
import { useWishlist } from '../../hooks/useWishlist';
import { cn } from '../../utils/format';

interface BottomNavProps {
  onOpenSearch: () => void;
}

export function BottomNav({ onOpenSearch }: BottomNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isHome = location.pathname === '/';
  const isWishlist = location.pathname.startsWith('/wishlist');
  const isBooking = location.pathname.startsWith('/booking');
  const { count: wishlistCount } = useWishlist();

  return (
    <>
      {/* Fixed Bottom Navigation Bar — Mobile Only (Uniqlo Signature) */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E0E0E0] bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="relative mx-auto grid h-14 max-w-md grid-cols-5 items-center px-1">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium',
              isHome && !menuOpen ? 'text-black' : 'text-[#666666]'
            )}
          >
            <Home className="h-[19px] w-[19px]" strokeWidth={isHome ? 2.1 : 1.6} />
            <span>Trang chủ</span>
          </NavLink>

          <NavLink
            to="/wishlist"
            onClick={() => setMenuOpen(false)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium',
              isWishlist && !menuOpen ? 'text-black' : 'text-[#666666]'
            )}
          >
            <span className="relative flex items-center justify-center">
              <Heart
                className={cn('h-[19px] w-[19px]', isWishlist && !menuOpen && 'fill-current')}
                strokeWidth={isWishlist ? 2.1 : 1.6}
              />
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold leading-none text-white">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </span>
            <span>Yêu thích</span>
          </NavLink>

          {/* Elevated Center Circular Search Button */}
          <div className="flex items-center justify-center">
            <button
              id="mobile-floating-search-btn"
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenSearch();
              }}
              aria-label="Tìm kiếm nhanh"
              className="flex h-11 w-11 -translate-y-1.5 items-center justify-center rounded-full border border-[#E0E0E0] bg-black text-white shadow-sm active:scale-95"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={2} />
            </button>
          </div>

          <NavLink
            to="/booking"
            onClick={() => setMenuOpen(false)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium',
              isBooking && !menuOpen ? 'text-black' : 'text-[#666666]'
            )}
          >
            <CalendarCheck className="h-[19px] w-[19px]" strokeWidth={isBooking ? 2.1 : 1.6} />
            <span>Đặt hoa</span>
          </NavLink>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium',
              menuOpen ? 'text-black' : 'text-[#666666]'
            )}
          >
            {menuOpen ? (
              <X className="h-[19px] w-[19px]" strokeWidth={2.1} />
            ) : (
              <Menu className="h-[19px] w-[19px]" strokeWidth={1.6} />
            )}
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {/* Fullscreen Clean Mobile Category & Navigation Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bottom-14 z-[60] overflow-y-auto bg-white md:hidden"
          >
            <div className="flex h-12 items-center justify-between border-b border-[#E0E0E0] px-5">
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-black">
                Danh mục & Điều hướng
              </span>
              <button
                type="button"
                aria-label="Đóng menu"
                onClick={() => setMenuOpen(false)}
                className="p-1 text-black"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="px-5 py-6">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                Bộ sưu tập hoa
              </p>
              <div className="divide-y divide-[#E0E0E0] border-y border-[#E0E0E0]">
                <Link
                  to="/collections"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[14px] font-medium text-[#1B1B1B]"
                >
                  <span>Tất cả mẫu hoa</span>
                  <ChevronRight className="h-4 w-4 text-[#8C8C8C]" strokeWidth={1.5} />
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/collections?category=${cat.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 text-[14px] text-[#1B1B1B]"
                  >
                    <span className="flex items-center gap-3">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-9 w-9 object-cover bg-[#F4F4F4]"
                      />
                      <span>{cat.name}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#8C8C8C]" strokeWidth={1.5} />
                  </Link>
                ))}
              </div>

              <p className="mb-3 mt-7 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                Mộc Hoa Atelier
              </p>
              <div className="divide-y divide-[#E0E0E0] border-y border-[#E0E0E0]">
                <Link
                  to="/about"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[14px] text-[#1B1B1B]"
                >
                  Về chúng tôi
                  <ChevronRight className="h-4 w-4 text-[#8C8C8C]" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[14px] text-[#1B1B1B]"
                >
                  Liên hệ & Showroom
                  <ChevronRight className="h-4 w-4 text-[#8C8C8C]" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/booking"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[14px] font-medium text-black"
                >
                  Yêu cầu đặt hoa
                  <ChevronRight className="h-4 w-4 text-black" strokeWidth={1.75} />
                </Link>
              </div>

              <div className="mt-7 bg-[#F4F4F4] p-4 text-xs leading-relaxed text-[#666666]">
                <p className="font-semibold text-[#1B1B1B]">42 Nguyễn Du, Quận 1, TP. HCM</p>
                <p className="mt-1">08:00 – 20:00 mỗi ngày · 0908 612 489</p>
                <p className="mt-0.5">hello@mochoaatelier.vn</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
