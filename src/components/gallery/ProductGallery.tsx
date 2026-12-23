import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/format';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  variantName: string;
}

export function ProductGallery({ images, productName, variantName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const currentImage = images[safeIndex] ?? images[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const openAt = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const handleMobileScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < images.length) {
      setActiveIndex(idx);
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, handlePrev, handleNext]);

  return (
    <div>
      {/* DESKTOP: Uniqlo-style 2-column stacked photo grid */}
      <div className="hidden gap-2 md:grid md:grid-cols-2">
        {images.map((img, idx) => (
          <button
            key={`${img}-${idx}`}
            type="button"
            onClick={() => openAt(idx)}
            aria-label={`Phóng to ảnh ${idx + 1} của ${productName}`}
            className={cn(
              'group relative overflow-hidden bg-[#F4F4F4] focus-visible:outline-black',
              idx === 0 && images.length % 2 === 1 ? 'md:col-span-2 aspect-[4/4]' : 'aspect-[3/4]'
            )}
          >
            <img
              src={img}
              alt={`${productName} — ${variantName} (${idx + 1})`}
              className="h-full w-full cursor-zoom-in object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
            <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center bg-white/90 text-black opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
            </span>
          </button>
        ))}
      </div>

      {/* MOBILE: Full-width horizontal swipeable carousel */}
      <div className="relative md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {images.map((img, idx) => (
            <button
              key={`mob-${img}-${idx}`}
              type="button"
              onClick={() => openAt(idx)}
              className="aspect-[3/4] w-full shrink-0 snap-center overflow-hidden bg-[#F4F4F4]"
            >
              <img
                src={img}
                alt={`${productName} — ${variantName} (${idx + 1})`}
                className="h-full w-full object-cover object-center"
              />
            </button>
          ))}
        </div>

        {/* Image counter badge */}
        <div className="pointer-events-none absolute bottom-3 right-3 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white tabular-price">
          {safeIndex + 1} / {images.length}
        </div>

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {images.map((_, idx) => (
              <button
                key={`dot-${idx}`}
                type="button"
                aria-label={`Chuyển đến ảnh ${idx + 1}`}
                onClick={() => {
                  const el = carouselRef.current;
                  if (el) el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' });
                  setActiveIndex(idx);
                }}
                className={cn(
                  'h-1.5 transition-all',
                  idx === safeIndex ? 'w-5 bg-black' : 'w-1.5 bg-[#C4C4C4]'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh phóng to"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Đóng xem ảnh"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-white/30 text-white hover:bg-white hover:text-black"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Ảnh trước"
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white hover:text-black sm:left-8"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Ảnh tiếp theo"
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white hover:text-black sm:right-8"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-3xl flex-col items-center gap-3"
            >
              <motion.img
                key={currentImage}
                src={currentImage}
                alt={`${productName} — ${variantName}`}
                initial={{ opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-[78vh] w-auto object-contain"
              />
              <div className="text-center text-white">
                <p className="text-sm font-semibold">{productName}</p>
                <p className="mt-0.5 text-xs text-white/65">
                  {variantName} · {safeIndex + 1} / {images.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
