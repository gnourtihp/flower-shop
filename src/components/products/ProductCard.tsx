import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategoryById } from '../../data/categories';
import type { FlowerProduct } from '../../types/flower';
import { cn, formatPrice, getPriceRange } from '../../utils/format';

interface ProductCardProps {
  product: FlowerProduct;
  aspectClass?: string;
  initialVariantId?: string;
  badge?: string;
}

function getBadgeClasses(label: string) {
  const normalized = label.trim().toLowerCase();
  if (normalized === 'bán chạy') {
    return 'bg-black text-white';
  }
  if (normalized === 'yêu thích') {
    return 'bg-white/95 text-[#1B1B1B] border border-black/15';
  }
  return 'bg-[#3F4A3C] text-white';
}

export function ProductCard({
  product,
  aspectClass = 'aspect-[3/4]',
  initialVariantId,
  badge,
}: ProductCardProps) {
  const defaultVariantId =
    initialVariantId && product.variants.some((v) => v.id === initialVariantId)
      ? initialVariantId
      : product.variants[0].id;
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariantId);
  const [slideDir, setSlideDir] = useState(1);

  const variantIndex = Math.max(
    0,
    product.variants.findIndex((v) => v.id === selectedVariantId)
  );
  const selectedVariant = product.variants[variantIndex] ?? product.variants[0];
  const hasMultipleVariants = product.variants.length > 1;

  const category = getCategoryById(product.category);
  const detailUrl = `/flowers/${product.slug}?variant=${selectedVariant.id}`;
  const activeBadge = badge ?? product.badge;
  const showExactPrice = Boolean(initialVariantId) || selectedVariantId !== product.variants[0].id;

  const stepVariant = (direction: -1 | 1, e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const total = product.variants.length;
    const nextIdx = (variantIndex + direction + total) % total;
    setSlideDir(direction);
    setSelectedVariantId(product.variants[nextIdx].id);
  };

  return (
    <article className="group flex flex-col">
      {/* Flat Sharp Image Frame with Variant Slider Controls */}
      <div className={cn('relative overflow-hidden bg-[#F4F4F4]', aspectClass)}>
        <Link to={detailUrl} className="block h-full w-full">
          <AnimatePresence mode="wait" initial={false} custom={slideDir}>
            <motion.img
              key={selectedVariant.thumbnail}
              src={selectedVariant.thumbnail}
              alt={`${product.name} — ${selectedVariant.name}`}
              loading="lazy"
              custom={slideDir}
              initial={{ opacity: 0.72, x: slideDir * 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.72, x: -slideDir * 14 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-center"
            />
          </AnimatePresence>
        </Link>

        {/* Minimalist Product Badge */}
        {activeBadge && (
          <span
            className={cn(
              'pointer-events-none absolute left-2 top-2 z-10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] sm:left-2.5 sm:top-2.5',
              getBadgeClasses(activeBadge)
            )}
          >
            {activeBadge}
          </span>
        )}

        {/* Prev / Next Variant Slide Arrows */}
        {hasMultipleVariants && (
          <>
            <button
              type="button"
              onClick={(e) => stepVariant(-1, e)}
              aria-label={`Phiên bản trước của ${product.name}`}
              className="pointer-events-none absolute left-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-black opacity-0 backdrop-blur-xs transition-all duration-200 hover:bg-white group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 sm:left-2 sm:h-8 sm:w-8"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={(e) => stepVariant(1, e)}
              aria-label={`Phiên bản tiếp theo của ${product.name}`}
              className="pointer-events-none absolute right-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-black opacity-0 backdrop-blur-xs transition-all duration-200 hover:bg-white group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 sm:right-2 sm:h-8 sm:w-8"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </>
        )}
      </div>

      {/* Uniqlo-style Compact Swatch Row */}
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label={`Chọn phiên bản màu cho ${product.name}`}
          className="flex flex-wrap items-center gap-1.5"
        >
          {product.variants.map((variant, idx) => {
            const isActive = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                title={`${variant.name} — ${formatPrice(variant.price)}`}
                aria-label={`Chọn phiên bản ${variant.name}`}
                aria-pressed={isActive}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSlideDir(idx >= variantIndex ? 1 : -1);
                  setSelectedVariantId(variant.id);
                }}
                className={cn(
                  'h-4 w-4 p-[1.5px] transition-all',
                  isActive ? 'border border-black' : 'border border-transparent hover:border-[#999999]'
                )}
              >
                <span
                  className="block h-full w-full border border-black/15"
                  style={{ backgroundColor: variant.color }}
                />
              </button>
            );
          })}
        </div>

        <span className="shrink-0 truncate text-[11px] text-[#666666]">
          {selectedVariant.name}
        </span>
      </div>

      {/* Concise Scannable Metadata */}
      <div className="mt-2 flex flex-col gap-0.5">
        <span className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#757575]">
          {category?.name}
        </span>

        <Link
          to={detailUrl}
          className="line-clamp-1 text-[13px] font-medium leading-snug text-[#1B1B1B] transition-colors hover:underline sm:text-[14px]"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="tabular-price text-[14px] font-bold text-black sm:text-[15px]">
            {showExactPrice ? formatPrice(selectedVariant.price) : getPriceRange(product)}
          </span>
          <span className="hidden text-[11px] text-[#8C8C8C] sm:inline">
            {product.variants.length} màu
          </span>
        </div>
      </div>
    </article>
  );
}
