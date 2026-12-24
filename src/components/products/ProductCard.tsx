import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../hooks/useWishlist';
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
  const [hoveredVariantId, setHoveredVariantId] = useState<string | null>(null);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [skipTransition, setSkipTransition] = useState(false);

  const trackViewportRef = useRef<HTMLDivElement>(null);
  const pointerStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lockedHorizontal: boolean;
    didDrag: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lockedHorizontal: false,
    didDrag: false,
  });
  const suppressClickRef = useRef(false);

  const variantIndex = Math.max(
    0,
    product.variants.findIndex((v) => v.id === selectedVariantId)
  );
  const selectedVariant = product.variants[variantIndex] ?? product.variants[0];
  const hoveredVariant = hoveredVariantId
    ? product.variants.find((v) => v.id === hoveredVariantId) ?? null
    : null;
  const displayVariant = hoveredVariant ?? selectedVariant;

  const totalVariants = product.variants.length;
  const hasMultipleVariants = totalVariants > 1;

  const category = getCategoryById(product.category);
  const {
    isWishlisted,
    addToWishlist,
    removeFromWishlist,
    openWishlistModal,
  } = useWishlist();
  const wishlisted = isWishlisted(product.id, selectedVariant.id);
  const detailUrl = `/flowers/${product.slug}?variant=${selectedVariant.id}`;
  const activeBadge = badge ?? product.badge;
  const showExactPrice =
    Boolean(hoveredVariant) ||
    Boolean(initialVariantId) ||
    selectedVariantId !== product.variants[0].id;

  const stepVariant = (direction: -1 | 1, e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setSkipTransition(false);
    setHoveredVariantId(null);
    const nextIdx = (variantIndex + direction + totalVariants) % totalVariants;
    setSelectedVariantId(product.variants[nextIdx].id);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultipleVariants) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button')) return;

    pointerStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lockedHorizontal: false,
      didDrag: false,
    };
    suppressClickRef.current = false;
    setSkipTransition(false);
    setHoveredVariantId(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.lockedHorizontal) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        // Yield to vertical scroll on touch devices
        state.active = false;
        return;
      }
      state.lockedHorizontal = true;
      state.didDrag = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    // Apply subtle rubber-band resistance past the first/last slide
    const atStart = variantIndex === 0 && dx > 0;
    const atEnd = variantIndex === totalVariants - 1 && dx < 0;
    setDragOffsetPx(atStart || atEnd ? dx * 0.35 : dx);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const wasHorizontalDrag = state.lockedHorizontal;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    state.active = false;
    state.pointerId = null;
    state.lockedHorizontal = false;

    if (wasHorizontalDrag) {
      suppressClickRef.current = true;
      const width = trackViewportRef.current?.offsetWidth ?? 300;
      const threshold = Math.min(56, width * 0.18);

      if (dx <= -threshold && variantIndex < totalVariants - 1) {
        setSelectedVariantId(product.variants[variantIndex + 1].id);
      } else if (dx >= threshold && variantIndex > 0) {
        setSelectedVariantId(product.variants[variantIndex - 1].id);
      }
    }

    setDragOffsetPx(0);
    setIsDragging(false);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  return (
    <article className="group flex flex-col">
      {/* Flat Sharp Image Frame with Continuous Drag/Swipe Variant Track */}
      <div
        ref={trackViewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={cn(
          'relative select-none overflow-hidden bg-[#F4F4F4] touch-pan-y',
          hasMultipleVariants && (isDragging ? 'cursor-grabbing' : 'cursor-grab'),
          aspectClass
        )}
      >
        <Link
          to={detailUrl}
          onClick={handleLinkClick}
          draggable={false}
          className="block h-full w-full"
        >
          {/* Continuous horizontal sliding track — no unmount flicker */}
          <div
            style={{
              transform: `translate3d(calc(-${variantIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            }}
            className={cn(
              'flex h-full w-full will-change-transform',
              isDragging || skipTransition
                ? 'transition-none'
                : 'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
            )}
          >
            {product.variants.map((variant, idx) => (
              <div key={variant.id} className="h-full w-full shrink-0">
                <img
                  src={variant.thumbnail}
                  alt={`${product.name} — ${variant.name}`}
                  loading={Math.abs(idx - variantIndex) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Direct instant overlay on swatch hover — no slide, no fade */}
          {hoveredVariant && (
            <img
              src={hoveredVariant.thumbnail}
              alt={`${product.name} — ${hoveredVariant.name}`}
              draggable={false}
              className="pointer-events-none absolute inset-0 z-[5] h-full w-full object-cover object-center"
            />
          )}
        </Link>

        {/* Minimalist Product Badge */}
        {activeBadge && (
          <span
            className={cn(
              'pointer-events-none absolute left-2 top-2 leading-none rounded-md z-10 px-2 py-1 text-[11px] tracking-[0.06em] sm:left-2.5 sm:top-2.5',
              getBadgeClasses(activeBadge)
            )}
          >
            {activeBadge}
          </span>
        )}

        {/* Prev / Next Variant Slide Arrows — revealed on card hover/focus */}
        {hasMultipleVariants && (
          <>
            <button
              type="button"
              onClick={(e) => stepVariant(-1, e)}
              aria-label={`Phiên bản trước của ${product.name}`}
              className="pointer-events-none absolute left-1.5 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full  text-white opacity-0  transition-all duration-200  group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 sm:left-2 sm:h-8 sm:w-8"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={(e) => stepVariant(1, e)}
              aria-label={`Phiên bản tiếp theo của ${product.name}`}
              className="pointer-events-none absolute right-1.5 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full  text-white opacity-0  transition-all duration-200  group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 sm:right-2 sm:h-8 sm:w-8"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={1.75} />
            </button>
          </>
        )}
      </div>

      {/* Uniqlo-style Compact Swatch Row with Instant Hover Preview */}
      <div
        className="mt-2.5 flex items-center justify-between gap-2"
        onMouseLeave={() => setHoveredVariantId(null)}
      >
        <div
          role="group"
          aria-label={`Chọn phiên bản màu cho ${product.name}`}
          className="flex flex-wrap items-center gap-1.5"
        >
          {product.variants.map((variant) => {
            const isSelected = variant.id === selectedVariant.id;
            const isHoveredSwatch = variant.id === hoveredVariantId;
            return (
              <button
                key={variant.id}
                type="button"
                title={`${variant.name} — ${formatPrice(variant.price)}`}
                aria-label={`Chọn phiên bản ${variant.name}`}
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredVariantId(variant.id)}
                onFocus={() => setHoveredVariantId(variant.id)}
                onBlur={() => setHoveredVariantId(null)}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSkipTransition(true);
                  setHoveredVariantId(null);
                  setSelectedVariantId(variant.id);
                }}
                className={cn(
                  'h-4 w-4 p-[1.5px] transition-colors',
                  isSelected || isHoveredSwatch
                    ? 'border border-black'
                    : 'border border-transparent hover:border-[#999999]'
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
          {displayVariant.name}
        </span>
      </div>

      {/* Concise Scannable Metadata */}
      <div className="mt-2 flex flex-col gap-0.5">
        <span className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#757575]">
          {category?.name}
        </span>

        <div className="flex items-start justify-between gap-2">
          <Link
            to={detailUrl}
            className="line-clamp-1 flex-1 text-[13px] font-medium leading-snug text-[#1B1B1B] transition-colors hover:underline sm:text-[14px]"
          >
            {product.name}
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (wishlisted) {
                removeFromWishlist(product.id, selectedVariant.id);
                return;
              }
              if (hasMultipleVariants) {
                openWishlistModal(product, selectedVariant.id, (chosenVariantId) => {
                  setSkipTransition(true);
                  setHoveredVariantId(null);
                  setSelectedVariantId(chosenVariantId);
                });
                return;
              }
              addToWishlist(product.id, selectedVariant.id);
            }}
            aria-label={
              wishlisted
                ? `Bỏ ${product.name} (${selectedVariant.name}) khỏi danh sách yêu thích`
                : `Thêm ${product.name} vào danh sách yêu thích`
            }
            aria-pressed={wishlisted}
            className="flex h-5 w-5 shrink-0 items-center justify-center text-[#757575] transition-transform hover:text-black active:scale-90"
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-colors',
                wishlisted && 'fill-[#D92D20] text-[#D92D20]'
              )}
              strokeWidth={1.75}
            />
          </button>
        </div>

        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="tabular-price text-[14px] font-bold text-black sm:text-[15px]">
            {showExactPrice ? formatPrice(displayVariant.price) : getPriceRange(product)}
          </span>
          <span className="hidden text-[11px] text-[#8C8C8C] sm:inline">
            {totalVariants} màu
          </span>
        </div>
      </div>
    </article>
  );
}
