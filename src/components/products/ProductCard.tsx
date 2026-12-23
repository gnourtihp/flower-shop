import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategoryById } from '../../data/categories';
import type { FlowerProduct } from '../../types/flower';
import { cn, formatPrice, getPriceRange } from '../../utils/format';

interface ProductCardProps {
  product: FlowerProduct;
  aspectClass?: string;
}

export function ProductCard({ product, aspectClass = 'aspect-[3/4]' }: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [isHovered, setIsHovered] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const category = getCategoryById(product.category);
  const detailUrl = `/flowers/${product.slug}?variant=${selectedVariant.id}`;
  const hoverImage = selectedVariant.images[1];
  const displayImage = isHovered && hoverImage ? hoverImage : selectedVariant.thumbnail;

  const showExactPrice = selectedVariantId !== product.variants[0].id;

  return (
    <article className="group flex flex-col">
      {/* Image Frame */}
      <Link
        to={detailUrl}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          'relative block overflow-hidden bg-[#EFEAE1]',
          aspectClass
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={displayImage}
            src={displayImage}
            alt={`${product.name} — ${selectedVariant.name}`}
            loading="lazy"
            initial={{ opacity: 0.72, scale: 1.02 }}
            animate={{ opacity: 1, scale: isHovered ? 1.04 : 1 }}
            exit={{ opacity: 0.72 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Subtle Editorial Hover Action */}
        <span
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between bg-[#F8F6F1]/92 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#292B26] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
        >
          Xem chi tiết
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      </Link>

      {/* Variant Thumbnails Row */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div
          role="group"
          aria-label={`Chọn phiên bản cho ${product.name}`}
          className="flex flex-wrap items-center gap-2"
        >
          {product.variants.map((variant) => {
            const isActive = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                title={`${variant.name} (${formatPrice(variant.price)})`}
                aria-label={`Chọn phiên bản ${variant.name}`}
                aria-pressed={isActive}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedVariantId(variant.id);
                }}
                className={cn(
                  'relative h-9 w-7 overflow-hidden bg-[#EFEAE1] transition-all duration-200',
                  isActive
                    ? 'ring-1 ring-[#405343] ring-offset-2 ring-offset-[#F8F6F1]'
                    : 'opacity-70 hover:opacity-100'
                )}
              >
                <img
                  src={variant.thumbnail}
                  alt={variant.name}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>

        <span className="shrink-0 text-[11px] text-[#85847D]">
          {selectedVariant.name}
        </span>
      </div>

      {/* Product Meta */}
      <div className="mt-3 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            to={detailUrl}
            className="font-serif text-[21px] leading-snug text-[#292B26] transition-colors hover:text-[#405343]"
          >
            {product.name}
          </Link>
        </div>

        <p className="line-clamp-2 text-[13px] leading-relaxed text-[#85847D]">
          {product.shortDescription}
        </p>

        <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#DED8CC]/70 pt-2.5 text-[13px]">
          <span className="font-normal text-[#292B26]">
            {showExactPrice ? formatPrice(selectedVariant.price) : getPriceRange(product)}
          </span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#85847D]">
            {category?.name}
          </span>
        </div>
      </div>
    </article>
  );
}
