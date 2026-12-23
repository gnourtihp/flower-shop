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
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#85847D]">
          Phiên bản màu sắc
        </span>
        <span className="flex items-center gap-2 text-sm text-[#292B26]">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-[#292B26]/15"
            style={{ backgroundColor: activeVariant.color }}
            aria-hidden="true"
          />
          <span className="font-medium">{activeVariant.name}</span>
          <span className="text-xs text-[#85847D]">({variants.length} lựa chọn)</span>
        </span>
      </div>

      {/* Image-based variant cards */}
      <div
        role="radiogroup"
        aria-label="Chọn phiên bản hoa"
        className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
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
                'group relative flex flex-col overflow-hidden text-left transition-all duration-300',
                isSelected
                  ? 'border border-[#405343] bg-[#EFEAE1]/70'
                  : 'border border-[#DED8CC] bg-transparent hover:border-[#85847D]'
              )}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEAE1]">
                <img
                  src={variant.thumbnail}
                  alt={variant.name}
                  className={cn(
                    'h-full w-full object-cover transition-transform duration-500',
                    isSelected ? 'scale-[1.03]' : 'group-hover:scale-[1.04]'
                  )}
                />
                {isSelected && (
                  <motion.span
                    layoutId="variant-check-badge"
                    transition={{ duration: 0.25 }}
                    className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center bg-[#405343] text-[#F8F6F1]"
                  >
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </motion.span>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-1 px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#292B26]/15"
                    style={{ backgroundColor: variant.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate text-[12px] font-medium text-[#292B26]">
                    {variant.name}
                  </span>
                </div>
                <span className="text-[11px] text-[#85847D]">
                  {formatPrice(variant.price)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected variant description box */}
      <motion.div
        key={activeVariant.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="border-l-2 border-[#405343] bg-[#EFEAE1]/60 px-4 py-3.5"
      >
        <p className="text-[13px] leading-relaxed text-[#43443E]">
          {activeVariant.description}
        </p>
        {activeVariant.flowerComposition && (
          <p className="mt-1.5 text-[12px] text-[#85847D]">
            <span className="font-medium text-[#292B26]/80">Thành phần chính:</span>{' '}
            {activeVariant.flowerComposition}
          </p>
        )}
      </motion.div>
    </div>
  );
}
