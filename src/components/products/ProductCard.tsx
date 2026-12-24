import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategoryById } from '../../data/categories';
import type { FlowerProduct } from '../../types/flower';
import { cn, formatPrice, getPriceRange } from '../../utils/format';

interface ProductCardProps {
  product: FlowerProduct;
  aspectClass?: string;
  initialVariantId?: string;
}

export function ProductCard({
  product,
  aspectClass = 'aspect-[3/4]',
  initialVariantId,
}: ProductCardProps) {
  const defaultVariantId =
    initialVariantId && product.variants.some((v) => v.id === initialVariantId)
      ? initialVariantId
      : product.variants[0].id;
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariantId);
  const [isHovered, setIsHovered] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const category = getCategoryById(product.category);
  const detailUrl = `/flowers/${product.slug}?variant=${selectedVariant.id}`;
  const hoverImage = selectedVariant.images[1];
  const displayImage = isHovered && hoverImage ? hoverImage : selectedVariant.thumbnail;

  const showExactPrice = Boolean(initialVariantId) || selectedVariantId !== product.variants[0].id;

  return (
    <article className="group flex flex-col">
      {/* Flat Sharp Image Frame */}
      <Link
        to={detailUrl}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn('relative block overflow-hidden bg-[#F4F4F4]', aspectClass)}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={displayImage}
            src={displayImage}
            alt={`${product.name} — ${selectedVariant.name}`}
            loading="lazy"
            initial={{ opacity: 0.78 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.78 }}
            transition={{ duration: 0.25 }}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </AnimatePresence>
      </Link>

      {/* Uniqlo-style Compact Swatch Row */}
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label={`Chọn phiên bản màu cho ${product.name}`}
          className="flex flex-wrap items-center gap-1.5"
        >
          {product.variants.map((variant) => {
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
