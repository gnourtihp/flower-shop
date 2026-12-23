import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { FlowerVariant } from '../../types/flower';
import { cn, formatPrice } from '../../utils/format';

interface VariantSelectorProps {
  variants: FlowerVariant[];
  selectedVariantId: string;
  onSelect: (variant: FlowerVariant) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
}: VariantSelectorProps) {
  const activeVariant = variants.find((v) => v.id === selectedVariantId) ?? variants[0];

  return (
    <div className="space-y-4">
      {/* Header label showing active color */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-black">
          Màu sắc:{' '}
          <span className="font-normal normal-case tracking-normal text-[#444444]">
            {activeVariant.name}
          </span>
        </span>
        <span className="text-[11px] text-[#666666]">{variants.length} phiên bản</span>
      </div>

      {/* Crisp Color Swatch Row (quick touch selector) */}
      <div className="flex flex-wrap items-center gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === activeVariant.id;
          return (
            <button
              key={`swatch-${variant.id}`}
              type="button"
              aria-label={`Chọn màu ${variant.name}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(variant)}
              className={cn(
                'h-8 w-8 p-[2px] transition-colors',
                isSelected ? 'border-2 border-black' : 'border border-[#D4D4D4] hover:border-[#666666]'
              )}
            >
              <span
                className="block h-full w-full border border-black/10"
                style={{ backgroundColor: variant.color }}
              />
            </button>
          );
        })}
      </div>

      {/* Image Thumbnail Variant Cards */}
      <div
        role="radiogroup"
        aria-label="Chọn phiên bản hoa"
        className="grid grid-cols-4 gap-2"
      >
        {variants.map((variant) => {
          const isSelected = variant.id === activeVariant.id;
          return (
            <button
              key={variant.id}
              id={`variant-option-${variant.id}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(variant)}
              className={cn(
                'group relative flex flex-col overflow-hidden text-left transition-colors',
                isSelected
                  ? 'border border-black bg-[#F4F4F4]'
                  : 'border border-[#E0E0E0] bg-white hover:border-[#8C8C8C]'
              )}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F4F4]">
                <img
                  src={variant.thumbnail}
                  alt={variant.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {isSelected && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center bg-black text-white">
                    <Check className="h-2.5 w-2.5" strokeWidth={2.75} />
                  </span>
                )}
              </div>
              <div className="px-1.5 py-1.5">
                <p className="truncate text-[11px] font-medium text-[#1B1B1B]">
                  {variant.name}
                </p>
                <p className="tabular-price truncate text-[10px] text-[#666666]">
                  {formatPrice(variant.price)}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected variant description box */}
      <motion.div
        key={activeVariant.id}
        initial={{ opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-[#F4F4F4] px-4 py-3 text-[13px] leading-relaxed text-[#444444]"
      >
        <p>{activeVariant.description}</p>
        {activeVariant.flowerComposition && (
          <p className="mt-1.5 text-[12px] text-[#666666]">
            <strong className="font-semibold text-[#1B1B1B]">Thành phần:</strong>{' '}
            {activeVariant.flowerComposition}
          </p>
        )}
      </motion.div>
    </div>
  );
}
