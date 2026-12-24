import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getCategoryById } from '../../data/categories';
import type { FlowerProduct } from '../../types/flower';
import { cn, formatPrice } from '../../utils/format';

interface WishlistVariantModalProps {
  product: FlowerProduct | null;
  initialVariantId?: string;
  isVariantWishlisted: (productId: string, variantId: string) => boolean;
  onConfirm: (productId: string, variantId: string) => void;
  onClose: () => void;
}

export function WishlistVariantModal({
  product,
  initialVariantId,
  isVariantWishlisted,
  onConfirm,
  onClose,
}: WishlistVariantModalProps) {
  const modalKey = product ? `${product.id}:${initialVariantId ?? ''}` : '';
  const defaultVariantId = product
    ? initialVariantId && product.variants.some((v) => v.id === initialVariantId)
      ? initialVariantId
      : (product.variants[0]?.id ?? '')
    : '';

  const [choice, setChoice] = useState<{ key: string; variantId: string } | null>(null);
  const selectedVariantId =
    choice && choice.key === modalKey ? choice.variantId : defaultVariantId;

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const activeVariant = product
    ? product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]
    : null;
  const category = product ? getCategoryById(product.category) : undefined;
  const alreadySaved =
    product && activeVariant ? isVariantWishlisted(product.id, activeVariant.id) : false;

  return (
    <AnimatePresence>
      {product && activeVariant && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="wishlist-variant-modal-title"
          className="fixed inset-0 z-[95] flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden border border-[#E0E0E0] bg-white shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E0E0E0] px-5 py-3.5">
              <h2
                id="wishlist-variant-modal-title"
                className="text-[13px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Chọn màu sắc yêu thích
              </h2>
              <button
                type="button"
                aria-label="Đóng hộp thoại"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center text-[#666666] transition-colors hover:text-black"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 py-4">
              {/* Product + Selected Variant Preview */}
              <div className="flex gap-4 border-b border-[#EEEEEE] pb-4">
                <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden bg-[#F4F4F4] sm:w-24">
                  <img
                    src={activeVariant.thumbnail}
                    alt={`${product.name} — ${activeVariant.name}`}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  {category && (
                    <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#757575]">
                      {category.name}
                    </p>
                  )}
                  <p className="mt-0.5 text-[16px] font-bold leading-snug text-black">
                    {product.name}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-[13px] text-[#444444]">
                    <span
                      className="inline-block h-3 w-3 shrink-0 border border-black/15"
                      style={{ backgroundColor: activeVariant.color }}
                    />
                    <span className="font-medium text-black">{activeVariant.name}</span>
                    {alreadySaved && (
                      <span className="bg-[#F4F4F4] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-[#666666]">
                        Đã lưu
                      </span>
                    )}
                  </p>
                  <p className="tabular-price mt-1.5 text-[15px] font-bold text-black">
                    {formatPrice(activeVariant.price)}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#666666]">
                    {activeVariant.description}
                  </p>
                </div>
              </div>

              {/* Color Variant Choices */}
              <div className="mt-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#444444]">
                    Phiên bản màu sắc
                  </span>
                  <span className="text-[11px] text-[#757575]">
                    {product.variants.length} lựa chọn
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label={`Chọn màu sắc cho ${product.name}`}
                  className="grid grid-cols-2 gap-2 sm:grid-cols-3"
                >
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    const isSaved = isVariantWishlisted(product.id, variant.id);

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() =>
                          setChoice({ key: modalKey, variantId: variant.id })
                        }
                        className={cn(
                          'relative flex items-center gap-2.5 border p-2.5 text-left transition-colors',
                          isSelected
                            ? 'border-black bg-[#F7F7F7]'
                            : 'border-[#E0E0E0] bg-white hover:border-[#8C8C8C]'
                        )}
                      >
                        <span
                          className="h-6 w-6 shrink-0 border border-black/15"
                          style={{ backgroundColor: variant.color }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-medium text-[#1B1B1B]">
                            {variant.name}
                          </p>
                          <p className="tabular-price truncate text-[11px] text-[#666666]">
                            {formatPrice(variant.price)}
                          </p>
                        </div>
                        {isSelected ? (
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-black text-white">
                            <Check className="h-2.5 w-2.5" strokeWidth={2.75} />
                          </span>
                        ) : (
                          isSaved && (
                            <Heart
                              className="h-3.5 w-3.5 shrink-0 fill-[#D92D20] text-[#D92D20]"
                              strokeWidth={1.75}
                            />
                          )
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-2.5 border-t border-[#E0E0E0] bg-[#FAFAFA] px-5 py-3.5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center border border-[#D4D4D4] bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B1B1B] transition-colors hover:border-black"
              >
                Hủy
              </button>
              <button
                id="confirm-wishlist-variant-btn"
                type="button"
                onClick={() => onConfirm(product.id, activeVariant.id)}
                className="inline-flex h-10 items-center justify-center gap-2 bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#333333]"
              >
                <Heart
                  className={cn(
                    'h-3.5 w-3.5',
                    alreadySaved && 'fill-[#D92D20] text-[#D92D20]'
                  )}
                  strokeWidth={2}
                />
                {alreadySaved ? 'Đã lưu — Xác nhận' : 'Xác nhận yêu thích'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
