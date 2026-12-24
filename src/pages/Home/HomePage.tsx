import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { ProductCard } from '../../components/products/ProductCard';
import { getCategoryById } from '../../data/categories';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { FlowerCategoryId } from '../../types/flower';
import { assetUrl, formatPrice } from '../../utils/format';

interface HeroShowcaseSection {
  id: string;
  categoryId: FlowerCategoryId;
  eyebrow: string;
  title: string;
  bannerDescription: string;
  productNote: string;
  image: string;
  mobileObjectPosition: string;
  ctaLabel: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

const HOME_SHOWCASES: HeroShowcaseSection[] = [
  {
    id: 'showcase-romantic',
    categoryId: 'romantic',
    eyebrow: 'Mộc Hoa Atelier · Romantic Collection',
    title: 'Hoa Tình Yêu',
    bannerDescription:
      'Hồng vườn cổ điển và mẫu đơn nhập khẩu. Sắc màu tinh giản, kết thủ công để lưu giữ trọn vẹn cảm xúc.',
    productNote:
      'Chọn ô màu bên dưới mỗi thiết kế để xem trước phiên bản trực tiếp ngay trên trang trước khi gửi yêu cầu đặt hoa.',
    image: assetUrl('/images/banner-romantic.jpg'),
    mobileObjectPosition: '70% center',
    ctaLabel: 'Xem bộ sưu tập',
    secondaryLabel: 'Đặt hoa ngay',
    secondaryTo: '/booking',
  },
  {
    id: 'showcase-seasonal',
    categoryId: 'seasonal',
    eyebrow: 'Seasonal Collection',
    title: 'Hoa Theo Mùa',
    bannerDescription:
      'Tulip Hà Lan và bình hoa gốm wabi-sabi được tuyển chọn tươi mới mỗi sáng theo nhịp chuyển giao bốn mùa.',
    productNote:
      'Mỗi lô hoa được nhập mới trong ngày, ưu tiên đường nét tự nhiên và độ nở bền đẹp cho không gian sống.',
    image: assetUrl('/images/banner-seasonal.jpg'),
    mobileObjectPosition: '70% center',
    ctaLabel: 'Khám phá hoa theo mùa',
  },
  {
    id: 'showcase-birthday',
    categoryId: 'birthday',
    eyebrow: 'Birthday Collection',
    title: 'Hoa Sinh Nhật',
    bannerDescription:
      'Giỏ mây thảo nguyên và bình gốm cẩm tú cầu dịu dàng, gửi trao lời chúc tuổi mới trọn vẹn.',
    productNote:
      'Đi kèm thiệp viết tay và ảnh chụp thực tế gửi bạn duyệt trước khi giao tận nơi trong ngày.',
    image: assetUrl('/images/banner-birthday.jpg'),
    mobileObjectPosition: '68% center',
    ctaLabel: 'Khám phá hoa sinh nhật',
  },
];

const EXTRA_CATEGORY_IDS: FlowerCategoryId[] = ['wedding', 'opening'];

export function HomePage() {
  useDocumentTitle(
    'Tiệm Hoa Nghệ Thuật & Thiết Kế Theo Yêu Cầu',
    'Mộc Hoa Atelier — Không gian trưng bày hoa nghệ thuật tối giản với các thiết kế hoa tươi cho sinh nhật, kỷ niệm, ngày cưới và khai trương.'
  );

  const extraCategories = EXTRA_CATEGORY_IDS.map((id) => {
    const category = getCategoryById(id);
    const products = flowerProducts.filter((p) => p.category === id);
    const minPrice = products.length
      ? Math.min(...products.flatMap((p) => p.variants.map((v) => v.price)))
      : 0;
    return category ? { category, count: products.length, minPrice } : null;
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <PageTransition>
      {HOME_SHOWCASES.map((showcase, index) => {
        const isFirst = index === 0;
        const sectionProducts = flowerProducts.filter((p) => p.category === showcase.categoryId);
        const variantCount = sectionProducts.reduce((sum, p) => sum + p.variants.length, 0);
        const minPrice = sectionProducts.length
          ? Math.min(...sectionProducts.flatMap((p) => p.variants.map((v) => v.price)))
          : 0;
        const HeadingTag = isFirst ? 'h1' : 'h2';

        return (
          <section key={showcase.id} id={showcase.id} className="w-full bg-white">
            {/* Full-bleed edge-to-edge hero banner */}
            <div
              className={
                isFirst
                  ? 'group relative h-[86svh] min-h-[540px] w-full overflow-hidden bg-[#1B1B1B] md:h-[82vh] md:min-h-[600px] md:max-h-[820px]'
                  : 'group relative h-[68svh] min-h-[440px] w-full overflow-hidden bg-[#1B1B1B] md:h-[70vh] md:min-h-[520px] md:max-h-[720px]'
              }
            >
              {isFirst ? (
                <motion.img
                  src={showcase.image}
                  alt={`${showcase.title} — Mộc Hoa Atelier`}
                  initial={{ scale: 1.03 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{ objectPosition: showcase.mobileObjectPosition }}
                  className="h-full w-full object-cover md:!object-center"
                />
              ) : (
                <img
                  src={showcase.image}
                  alt={`${showcase.title} — Mộc Hoa Atelier`}
                  loading="lazy"
                  style={{ objectPosition: showcase.mobileObjectPosition }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] md:!object-center"
                />
              )}

              {/* Legible directional scrim that keeps right-side florals bright and pure */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/38 to-black/14 md:bg-gradient-to-r md:from-black/62 md:via-black/26 md:to-transparent" />

              <div className="absolute inset-0 mx-auto flex max-w-[1440px] items-end px-5 pb-11 sm:px-8 md:items-center md:pb-0 lg:px-10">
                <div className="max-w-lg text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
                    {showcase.eyebrow}
                  </p>
                  <HeadingTag
                    className={
                      isFirst
                        ? 'mt-2.5 text-4xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-6xl'
                        : 'mt-2.5 text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-4xl lg:text-5xl'
                    }
                  >
                    {showcase.title}
                  </HeadingTag>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/90 sm:text-[15px]">
                    {showcase.bannerDescription}
                  </p>
                  <p className="tabular-price mt-3 text-[14px] font-bold text-white sm:text-[15px]">
                    Từ {formatPrice(minPrice)}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to={`/collections?category=${showcase.categoryId}`}
                      id={isFirst ? 'hero-cta-collections' : `${showcase.id}-cta`}
                      className="inline-flex h-11 items-center gap-2 bg-white px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#EAEAEA]"
                    >
                      {showcase.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </Link>
                    {showcase.secondaryLabel && showcase.secondaryTo && (
                      <Link
                        to={showcase.secondaryTo}
                        id="hero-cta-booking"
                        className="inline-flex h-11 items-center border border-white/80 bg-black/25 px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-black"
                      >
                        {showcase.secondaryLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Corresponding category products directly beneath the banner */}
            <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-12 md:items-start lg:gap-x-8">
                <div className="col-span-2 flex flex-col justify-between border-b border-[#E0E0E0] pb-6 md:col-span-4 md:h-full md:border-b-0 md:border-r md:pb-0 md:pr-8 lg:pr-10">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                      {sectionProducts.length} thiết kế · {variantCount} sắc màu
                    </p>
                    <h3 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-black sm:text-3xl">
                      {showcase.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-[13px] leading-[1.7] text-[#555555] sm:text-[14px]">
                      {showcase.productNote}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 md:mt-10 md:flex-col md:items-start">
                    <p className="tabular-price text-[13px] text-[#555555]">
                      Chỉ từ <span className="font-bold text-black">{formatPrice(minPrice)}</span>
                    </p>
                    <Link
                      to={`/collections?category=${showcase.categoryId}`}
                      className="inline-flex h-10 items-center gap-2 border border-black bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-black hover:text-white"
                    >
                      Xem tất cả
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>

                {sectionProducts.map((product) => (
                  <div key={product.id} className="md:col-span-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Compact bar for remaining collections so users can reach all 8 designs */}
      {extraCategories.length > 0 && (
        <section className="border-t border-[#E0E0E0] bg-[#F4F4F4]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between md:py-10 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
                Danh mục khác
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {extraCategories.map(({ category, minPrice }) => (
                  <Link
                    key={category.id}
                    to={`/collections?category=${category.id}`}
                    className="group flex items-center gap-3 border border-[#DCDCDC] bg-white pr-4 transition-colors hover:border-black"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 object-cover bg-[#EAEAEA]"
                    />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-black group-hover:underline">
                        {category.name}
                      </p>
                      <p className="tabular-price text-[11px] text-[#666666]">
                        Từ {formatPrice(minPrice)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/collections"
              className="editorial-link shrink-0 self-start text-[12px] font-semibold uppercase tracking-[0.1em] text-black md:self-auto"
            >
              Xem toàn bộ {flowerProducts.length} thiết kế
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </section>
      )}

      {/* Clean Monochrome CTA Strip */}
      <section className="relative overflow-hidden bg-black text-white">
        <img
          src={assetUrl('/images/cta-floral.jpg')}
          alt="Đặt thiết kế hoa theo yêu cầu"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-55"
        />
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:py-20 lg:px-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Custom Arrangement
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
              Cần thiết kế hoa theo màu sắc & ngân sách riêng?
            </h2>
            <p className="mt-2.5 text-[14px] text-white/80">
              Gửi yêu cầu trực tuyến — đội ngũ Mộc Hoa sẽ liên hệ tư vấn trong 30 phút.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/booking"
              id="cta-banner-booking"
              className="inline-flex h-11 items-center gap-2 bg-white px-7 text-[12px] font-semibold uppercase tracking-[0.1em] text-black hover:bg-[#EAEAEA]"
            >
              Gửi yêu cầu
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center border border-white/70 px-7 text-[12px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black"
            >
              Liên hệ showroom
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
