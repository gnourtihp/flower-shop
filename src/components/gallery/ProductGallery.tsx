import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '../../utils/format';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  variantName: string;
}

export function ProductGallery({ images, productName, variantName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const currentImage = images[safeIndex] ?? images[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div
        className="group relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE1]"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setZoomOrigin(null)}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={currentImage}
            src={currentImage}
            alt={`${productName} — ${variantName} (${activeIndex + 1})`}
            initial={{ opacity: 0.4, scale: 1.02 }}
            animate={{ opacity: 1, scale: zoomOrigin ? 1.18 : 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={
              zoomOrigin
                ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }
                : undefined
            }
            onClick={() => setLightboxOpen(true)}
            className="h-full w-full cursor-zoom-in object-cover object-center transition-transform duration-200"
          />
        </AnimatePresence>

        {/* Fullscreen Button */}
        <button
          id="gallery-fullscreen-btn"
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Phóng to ảnh toàn màn hình"
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-[#F8F6F1]/90 text-[#292B26] backdrop-blur-sm transition-colors hover:bg-[#405343] hover:text-[#F8F6F1]"
        >
          <Expand className="h-4 w-4" strokeWidth={1.5} />
        </button>

        {/* Subtle Prev/Next Controls on multi-image gallery */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ảnh trước"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-[#F8F6F1]/85 text-[#292B26] opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-[#405343] hover:text-[#F8F6F1]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-[#F8F6F1]/85 text-[#292B26] opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-[#405343] hover:text-[#F8F6F1]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute bottom-4 left-4 bg-[#F8F6F1]/88 px-3 py-1 text-[11px] tracking-[0.14em] text-[#292B26] backdrop-blur-sm">
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((img, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                aria-label={`Xem ảnh ${idx + 1}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'relative aspect-[3/4] overflow-hidden bg-[#EFEAE1] transition-all duration-200',
                  isActive
                    ? 'ring-1 ring-[#405343] ring-offset-2 ring-offset-[#F8F6F1]'
                    : 'opacity-65 hover:opacity-100'
                )}
              >
                <img
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#292B26]/95 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh phóng to"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Đóng xem ảnh"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-[#F8F6F1]/25 text-[#F8F6F1] transition-colors hover:bg-[#F8F6F1] hover:text-[#292B26]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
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
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#F8F6F1]/25 text-[#F8F6F1] transition-colors hover:bg-[#F8F6F1] hover:text-[#292B26] sm:left-8"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Ảnh tiếp theo"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#F8F6F1]/25 text-[#F8F6F1] transition-colors hover:bg-[#F8F6F1] hover:text-[#292B26] sm:right-8"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-3xl flex-col items-center gap-4"
            >
              <motion.img
                key={currentImage}
                src={currentImage}
                alt={`${productName} — ${variantName}`}
                initial={{ opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="max-h-[78vh] w-auto object-contain"
              />
              <div className="text-center text-[#F8F6F1]/85">
                <p className="font-serif text-xl">{productName}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-[#F8F6F1]/60">
                  {variantName} · {activeIndex + 1} / {images.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
