import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Flower2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { DetailBookingModal } from '../../components/booking/DetailBookingModal';
import { Accordion, type AccordionItem } from '../../components/common/Accordion';
import { PageTransition } from '../../components/common/PageTransition';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ProductGallery } from '../../components/gallery/ProductGallery';
import { ProductCard } from '../../components/products/ProductCard';
import { VariantSelector } from '../../components/variants/VariantSelector';
import { getCategoryById } from '../../data/categories';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { FlowerVariant } from '../../types/flower';
import { formatPrice } from '../../utils/format';

export function FlowerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const product = flowerProducts.find((p) => p.slug === slug);

  useDocumentTitle(
    product ? `${product.name}` : 'Không tìm thấy sản phẩm',
    product?.shortDescription
  );

  const variantParam = searchParams.get('variant');

  if (!product) {
    return (
      <PageTransition>
        <section className="mx-auto flex min-h-[65vh] max-w-4xl flex-col items-center justify-center px-6 py-32 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
            404 · Không tìm thấy
          </p>
          <h1 className="mt-3 text-3xl font-bold text-black sm:text-4xl">
            Mẫu hoa này không tồn tại
          </h1>
          <Link
            to="/collections"
            className="mt-7 inline-flex h-11 items-center gap-2 bg-black px-6 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#333333]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            Quay lại bộ sưu tập
          </Link>
        </section>
      </PageTransition>
    );
  }

  const selectedVariant =
    product.variants.find((v) => v.id === variantParam) ?? product.variants[0];
  const category = getCategoryById(product.category);

  const handleVariantSelect = (variant: FlowerVariant) => {
    const next = new URLSearchParams(searchParams);
    next.set('variant', variant.id);
    setSearchParams(next, { replace: true });
  };

  const handleBookNow = () => {
    setBookingModalOpen(true);
  };

  const relatedProducts = [
    ...flowerProducts.filter((p) => p.slug !== product.slug && p.category === product.category),
    ...flowerProducts.filter((p) => p.slug !== product.slug && p.category !== product.category),
  ].slice(0, 4);

  const accordionItems: AccordionItem[] = [
    {
      id: 'flowers',
      title: 'Loại hoa & Phong cách thiết kế',
      content: (
        <div className="space-y-2.5">
          <ul className="list-inside list-disc space-y-1">
            {product.details.flowerTypes.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>
            <strong className="font-semibold text-black">Phong cách:</strong>{' '}
            {product.details.arrangementStyle}
          </p>
          <p>
            <strong className="font-semibold text-black">Kích thước:</strong>{' '}
            {product.details.dimensions}
          </p>
        </div>
      ),
    },
    {
      id: 'packaging',
      title: 'Đóng gói & Phụ kiện đi kèm',
      content: <p>{product.details.packaging}</p>,
    },
    {
      id: 'care',
      title: 'Hướng dẫn chăm sóc',
      content: (
        <ul className="list-inside list-disc space-y-1">
          {product.details.careInstructions.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'custom',
      title: 'Tùy chỉnh theo yêu cầu',
      content: <p>{product.details.customization}</p>,
    },
  ];

  return (
    <>
      <PageTransition>
      <section className="mx-auto max-w-[1440px] px-0 pb-16 pt-12 md:px-6 md:pt-20 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Đường dẫn"
          className="mb-4 flex flex-wrap items-center gap-1.5 px-4 pt-3 text-[11px] text-[#666666] md:mb-6 md:px-0 md:pt-0"
        >
          <Link to="/" className="hover:text-black hover:underline">
            Trang chủ
          </Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-black hover:underline">
            Bộ sưu tập
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                to={`/collections?category=${category.id}`}
                className="hover:text-black hover:underline"
              >
                {category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        {/* Main Uniqlo Split: Left 2-col Photo Grid / Right Sticky Info */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* Left: Gallery */}
          <div className="md:col-span-7">
            <ProductGallery
              key={selectedVariant.id}
              images={selectedVariant.images}
              productName={product.name}
              variantName={selectedVariant.name}
            />
          </div>

          {/* Right: Sticky Product Details */}
          <div className="px-4 md:col-span-5 md:px-0">
            <div className="md:sticky md:top-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                {category?.name} · {product.englishName}
              </p>

              <h1 className="mt-1.5 text-2xl font-bold leading-tight tracking-[-0.02em] text-black sm:text-3xl">
                {product.name}
              </h1>

              <motion.div
                key={selectedVariant.id}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="mt-3 flex items-baseline gap-3 border-b border-[#E0E0E0] pb-4"
              >
                <span className="tabular-price text-2xl font-bold text-black sm:text-[1.75rem]">
                  {formatPrice(selectedVariant.price)}
                </span>
                <span className="text-[12px] text-[#666666]">
                  Phiên bản: {selectedVariant.name}
                </span>
              </motion.div>

              <p className="mt-4 text-[13px] leading-relaxed text-[#444444]">
                {product.description}
              </p>

              {/* Variant Selector */}
              <div className="mt-6">
                <VariantSelector
                  variants={product.variants}
                  selectedVariantId={selectedVariant.id}
                  onSelect={handleVariantSelect}
                />
              </div>

              {/* Primary Sharp Black CTA */}
              <div className="mt-6">
                <button
                  id="detail-booking-cta"
                  type="button"
                  onClick={handleBookNow}
                  className="flex h-12 w-full items-center justify-center gap-2 bg-black text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#333333]"
                >
                  Yêu cầu đặt hoa
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <p className="mt-2 text-center text-[11px] text-[#666666]">
                  Mở biểu mẫu đặt ngay cho mẫu <strong className="text-black">{product.name}</strong>{' '}
                  ({selectedVariant.name})
                </p>
              </div>

              {/* Service Specs */}
              <div className="mt-6 space-y-2 border-y border-[#E0E0E0] py-4 text-[12px] text-[#444444]">
                <div className="flex items-center gap-2.5">
                  <Flower2 className="h-4 w-4 shrink-0 text-black" strokeWidth={1.5} />
                  <span>Hoa tươi nhập mới & tuyển chọn mỗi sáng</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-black" strokeWidth={1.5} />
                  <span>{product.details.leadTime}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-black" strokeWidth={1.5} />
                  <span>Gửi ảnh duyệt trước khi giao tận nơi</span>
                </div>
              </div>

              {/* Accordions */}
              <div className="mt-6">
                <Accordion items={accordionItems} defaultOpenId="flowers" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products — 4 col desktop / 2 col mobile */}
      <section className="border-t border-[#E0E0E0] bg-white px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading
            title="Có thể bạn cũng yêu thích"
            action={
              <Link
                to="/collections"
                className="editorial-link text-[12px] font-semibold uppercase tracking-[0.1em] text-black"
              >
                Xem tất cả <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            }
          />
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom Quick-Book Bar */}
      <div className="fixed inset-x-0 bottom-[62px] z-30 flex items-center justify-between gap-3 border-t border-[#E0E0E0] bg-white/95 px-4 py-2.5 shadow-[0_-2px_10px_rgba(0,0,0,0.04)] backdrop-blur-md md:hidden">
        <div className="min-w-0">
          <p className="truncate text-[11px] text-[#666666]">{selectedVariant.name}</p>
          <p className="tabular-price text-[15px] font-bold text-black">
            {formatPrice(selectedVariant.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleBookNow}
          className="h-10 shrink-0 bg-black px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
        >
          Yêu cầu đặt hoa
        </button>
      </div>
    </PageTransition>

      <DetailBookingModal
        open={bookingModalOpen}
        product={product}
        initialVariantId={selectedVariant.id}
        onClose={() => setBookingModalOpen(false)}
      />
    </>
  );
}
