import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cn } from '../../utils/format';

const NAV_LINKS = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/collections', label: 'Bộ sưu tập', end: false },
  { to: '/about', label: 'Về chúng tôi', end: false },
  { to: '/contact', label: 'Liên hệ', end: false },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          solidHeader
            ? 'border-b border-[#DED8CC]/80 bg-[#F8F6F1]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Logo */}
          <Link
            to="/"
            id="brand-logo-link"
            className="flex flex-col items-start leading-none focus-visible:outline-none"
          >
            <span className="font-serif text-[26px] font-medium tracking-[0.14em] text-[#292B26] sm:text-[28px]">
              MỘC HOA
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-[#85847D]">
              Atelier
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 text-[13px] font-normal tracking-[0.06em] transition-colors',
                    isActive
                      ? 'text-[#405343] font-medium'
                      : 'text-[#292B26]/80 hover:text-[#405343]'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#405343]"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <Link
              to="/booking"
              id="header-cta-booking"
              className="inline-flex h-10 items-center justify-center bg-[#405343] px-6 text-[12px] font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors duration-300 hover:bg-[#314033]"
            >
              Đặt hoa
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 md:hidden">
            <Link
              to="/booking"
              className="bg-[#405343] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F8F6F1]"
            >
              Đặt hoa
            </Link>
            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center text-[#292B26]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-20 z-40 flex flex-col justify-between bg-[#F8F6F1] px-8 py-10 md:hidden"
          >
            <nav aria-label="Menu di động" className="flex flex-col divide-y divide-[#DED8CC]">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block py-5 font-serif text-3xl transition-colors',
                        isActive ? 'text-[#405343]' : 'text-[#292B26]'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.22, duration: 0.3 }}
                className="pt-8"
              >
                <Link
                  to="/booking"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 w-full items-center justify-center bg-[#405343] text-xs font-medium uppercase tracking-[0.16em] text-[#F8F6F1]"
                >
                  Yêu cầu đặt hoa
                </Link>
              </motion.div>
            </nav>

            <div className="border-t border-[#DED8CC] pt-6 text-xs leading-relaxed text-[#85847D]">
              <p className="font-medium text-[#292B26]">Mộc Hoa Atelier — Quận 1, TP. Hồ Chí Minh</p>
              <p className="mt-1">08:00 – 20:00 mỗi ngày · 0908 612 489</p>
              <p className="mt-0.5">hello@mochoaatelier.vn</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
