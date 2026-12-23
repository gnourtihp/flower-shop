import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Flower2, ShieldCheck } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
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
  const navigate = useNavigate();

  const product = flowerProducts.find((p) => p.slug === slug);

  useDocumentTitle(
    product ? `${product.name}` : 'Không tìm thấy sản phẩm',
    product?.shortDescription
  );

  const variantParam = searchParams.get('variant');

  if (!product) {
    return (
      <PageTransition>
        <section className="mx-auto flex min-h-[65vh] max-w-4xl flex-col items-center justify-center px-6 py-36 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#85847D]">
            404 · Không tìm thấy
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[#292B26] sm:text-5xl">
            Mẫu hoa này không tồn tại
          </h1>
          <p className="mt-4 max-w-md text-sm text-[#85847D]">
            Có thể đường dẫn đã thay đổi hoặc mẫu hoa tạm ngừng theo mùa. Mời bạn xem các thiết
            kế đang có tại bộ sưu tập.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex h-12 items-center gap-2 bg-[#405343] px-7 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors hover:bg-[#314033]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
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
    navigate(`/booking?product=${product.id}&variant=${selectedVariant.id}`);
  };

  const relatedProducts = [
    ...flowerProducts.filter((p) => p.slug !== product.slug && p.category === product.category),
    ...flowerProducts.filter((p) => p.slug !== product.slug && p.category !== product.category),
  ].slice(0, 3);

  const accordionItems: AccordionItem[] = [
    {
      id: 'flowers',
      title: 'Loại hoa & Phong cách thiết kế',
      content: (
        <div className="space-y-3">
          <div>
            <p className="font-medium text-[#292B26]">Các loài hoa chính:</p>
            <ul className="mt-1.5 list-inside list-disc space-y-1 text-[#57564F]">
              {product.details.flowerTypes.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <p>
            <strong className="font-medium text-[#292B26]">Phong cách cắm:</strong>{' '}
            {product.details.arrangementStyle}
          </p>
          <p>
            <strong className="font-medium text-[#292B26]">Kích thước tham khảo:</strong>{' '}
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
      title: 'Hướng dẫn chăm sóc giữ hoa tươi lâu',
      content: (
        <ul className="list-inside list-disc space-y-1.5">
          {product.details.careInstructions.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'custom',
      title: 'Tùy chỉnh theo yêu cầu riêng',
      content: <p>{product.details.customization}</p>,
    },
  ];

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-28 lg:px-10 lg:pb-28 lg:pt-32">
        {/* Breadcrumb */}
        <nav aria-label="Đường dẫn" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#85847D]">
          <Link to="/" className="transition-colors hover:text-[#405343]">
            Trang chủ
          </Link>
          <span>/</span>
          <Link to="/collections" className="transition-colors hover:text-[#405343]">
            Bộ sưu tập
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                to={`/collections?category=${category.id}`}
                className="transition-colors hover:text-[#405343]"
              >
                {category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[#292B26]">{product.name}</span>
        </nav>

        {/* Main 2-column Showcase */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive Gallery */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <ProductGallery
                key={selectedVariant.id}
                images={selectedVariant.images}
                productName={product.name}
                variantName={selectedVariant.name}
              />
            </div>
          </div>

          {/* Right: Info, Variant Selector, Booking CTA, Accordion */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#85847D]">
              <span>{category?.name}</span>
              <span className="h-1 w-1 rounded-full bg-[#C99D9B]" aria-hidden="true" />
              <span>{product.englishName}</span>
            </div>

            <h1 className="mt-3 font-serif text-4xl leading-[1.1] text-[#292B26] sm:text-5xl">
              {product.name}
            </h1>

            <motion.div
              key={selectedVariant.id}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-5 flex items-baseline gap-4 border-b border-[#DED8CC] pb-6"
            >
              <span className="font-serif text-3xl text-[#405343] sm:text-[2.1rem]">
                {formatPrice(selectedVariant.price)}
              </span>
              <span className="text-xs text-[#85847D]">
                Giá tham khảo cho phiên bản {selectedVariant.name}
              </span>
            </motion.div>

            <p className="mt-6 text-[15px] leading-[1.8] text-[#57564F]">
              {product.description}
            </p>

            {/* Interactive Variant Selector */}
            <div className="mt-9">
              <VariantSelector
                variants={product.variants}
                selectedVariantId={selectedVariant.id}
                onSelect={handleVariantSelect}
              />
            </div>

            {/* Primary Booking CTA */}
            <div className="mt-9 space-y-3">
              <button
                id="detail-booking-cta"
                type="button"
                onClick={handleBookNow}
                className="flex h-14 w-full items-center justify-center gap-3 bg-[#405343] px-8 text-[12px] font-medium uppercase tracking-[0.18em] text-[#F8F6F1] transition-colors duration-300 hover:bg-[#314033]"
              >
                Yêu cầu đặt hoa
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <p className="text-center text-xs text-[#85847D]">
                Chuyển đến biểu mẫu yêu cầu đặt hoa với mẫu{' '}
                <strong className="font-medium text-[#292B26]">{product.name}</strong> ({selectedVariant.name})
              </p>
            </div>

            {/* Subtle Service Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#DED8CC] py-5 sm:grid-cols-3">
              <div className="flex items-start gap-2.5 text-xs text-[#57564F]">
                <Flower2 className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <span>Hoa tươi nhập mới & tuyển chọn mỗi sáng</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-[#57564F]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <span>{product.details.leadTime}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-[#57564F]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <span>Gửi ảnh duyệt trước khi giao tận nơi</span>
              </div>
            </div>

            {/* Clean Details Accordions */}
            <div className="mt-10">
              <Accordion items={accordionItems} defaultOpenId="flowers" />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-[#DED8CC] bg-[#EFEAE1]/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Gợi ý dành cho bạn"
            title="Có thể bạn cũng yêu thích"
            action={
              <Link
                to="/collections"
                className="editorial-link text-[12px] font-medium uppercase tracking-[0.16em] text-[#405343]"
              >
                Xem tất cả <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
