import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { flowerProducts } from '../../data/flowers';
import { formatPrice } from '../../utils/format';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const POPULAR_TERMS = [
  'Hồng vườn',
  'Tulip',
  'Mẫu đơn',
  'Hoa cưới',
  'Cẩm tú cầu',
  'Khai trương',
];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return flowerProducts.slice(0, 4);
    return flowerProducts
      .filter((p) =>
        [
          p.name,
          p.englishName,
          p.shortDescription,
          ...p.tags,
          ...p.variants.map((v) => v.name),
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 8);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    navigate(q ? `/collections?q=${encodeURIComponent(q)}` : '/collections');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex flex-col bg-black/45"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Tìm kiếm mẫu hoa"
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full overflow-y-auto bg-white shadow-sm"
          >
            <div className="mx-auto max-w-6xl px-5 py-5 sm:px-0 sm:py-4">
              <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-black pb-3">
                <Search className="h-5 w-5 shrink-0 text-[#1B1B1B]" strokeWidth={1.75} />
                <input
                  ref={inputRef}
                  id="global-search-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm mẫu hoa, loài hoa, màu sắc..."
                  className="w-full bg-transparent text-base text-[#1B1B1B] placeholder:text-[#8C8C8C] focus:outline-none sm:text-lg"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Xóa từ khóa"
                    onClick={() => setQuery('')}
                    className="p-1 text-[#666666] hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Đóng tìm kiếm"
                  onClick={onClose}
                  className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center border border-[#E0E0E0] text-[#1B1B1B] hover:border-black"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </form>

              {/* Popular keywords */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#666666]">
                  Gợi ý:
                </span>
                {POPULAR_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border border-[#E0E0E0] bg-[#F4F4F4] px-3 py-1.5 text-xs text-[#1B1B1B] transition-colors hover:border-black hover:bg-white"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Instant preview grid */}
              <div className="mt-7">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                    {query.trim() ? `Kết quả (${results.length})` : 'Mẫu hoa nổi bật'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B1B1B] underline underline-offset-4 hover:text-[#666666]"
                  >
                    Xem tất cả trong Bộ sưu tập
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                {results.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        to={`/flowers/${product.slug}`}
                        onClick={onClose}
                        className="group block"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#F4F4F4]">
                          <img
                            src={product.variants[0].thumbnail}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <p className="mt-2.5 truncate text-[13px] font-medium text-[#1B1B1B]">
                          {product.name}
                        </p>
                        <p className="tabular-price mt-0.5 text-[12px] text-[#666666]">
                          Từ {formatPrice(Math.min(...product.variants.map((v) => v.price)))}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="py-10 text-center text-sm text-[#666666]">
                    Không tìm thấy mẫu hoa phù hợp với “{query}”.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
