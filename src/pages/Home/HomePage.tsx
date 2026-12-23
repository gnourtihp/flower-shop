import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ProductCard } from '../../components/products/ProductCard';
import { categories } from '../../data/categories';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { assetUrl, formatPrice } from '../../utils/format';

interface EditorialBanner {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  priceLabel: string;
  image: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  objectPosition?: string;
}

const FULL_BLEED_BANNERS: EditorialBanner[] = [
  {
    id: 'banner-romantic',
    eyebrow: 'Romantic Collection',
    title: 'Hoa Tình Yêu',
    description: 'Hồng vườn cổ điển & mẫu đơn nhập khẩu. Sắc màu tinh giản, lưu giữ trọn vẹn cảm xúc.',
    priceLabel: 'Từ 1.250.000 ₫',
    image: assetUrl('/images/rose-classic-red.jpg'),
    ctaLabel: 'Xem bộ sưu tập',
    ctaTo: '/collections?category=romantic',
    secondaryLabel: 'Đặt ngay',
    secondaryTo: '/flowers/bo-hong-co-dien',
    objectPosition: 'center 38%',
  },
  {
    id: 'banner-seasonal',
    eyebrow: 'Seasonal Collection',
    title: 'Hoa Theo Mùa',
    description: 'Tulip Hà Lan và bình hoa gốm wabi-sabi được tuyển chọn tươi mới mỗi sáng.',
    priceLabel: 'Từ 980.000 ₫',
    image: assetUrl('/images/tulip-blush-cream.jpg'),
    ctaLabel: 'Khám phá',
    ctaTo: '/collections?category=seasonal',
    objectPosition: 'center 40%',
  },
  {
    id: 'banner-wedding',
    eyebrow: 'Bridal Atelier',
    title: 'Hoa Cưới',
    description: 'Thiết kế dáng bay hữu cơ cùng ruy-băng lụa tơ tằm dành riêng cho ngày trọng đại.',
    priceLabel: 'Từ 1.950.000 ₫',
    image: assetUrl('/images/wedding-classic-ivory.jpg'),
    ctaLabel: 'Xem mẫu hoa cưới',
    ctaTo: '/collections?category=wedding',
    objectPosition: 'center 45%',
  },
  {
    id: 'banner-opening',
    eyebrow: 'Grand Opening',
    title: 'Hoa Khai Trương',
    description: 'Kệ hoa đứng phong cách kiến trúc tối giản — sang trọng và khác biệt.',
    priceLabel: 'Từ 2.650.000 ₫',
    image: assetUrl('/images/opening-warm-amber.jpg'),
    ctaLabel: 'Khám phá',
    ctaTo: '/collections?category=opening',
    objectPosition: 'center 36%',
  },
];

export function HomePage() {
  useDocumentTitle(
    'Tiệm Hoa Nghệ Thuật & Thiết Kế Theo Yêu Cầu',
    'Mộc Hoa Atelier — Không gian trưng bày hoa nghệ thuật tối giản với các thiết kế hoa tươi cho sinh nhật, kỷ niệm, ngày cưới và khai trương.'
  );

  const minAllPrice = Math.min(
    ...flowerProducts.flatMap((p) => p.variants.map((v) => v.price))
  );

  return (
    <PageTransition>
      {/* 1. Primary Full-Bleed Hero Banner (Uniqlo LifeWear Style) */}
      <section className="relative h-[88svh] min-h-[560px] w-full overflow-hidden bg-[#1B1B1B] md:h-[86vh] md:min-h-[620px]">
        <motion.img
          src={assetUrl('/images/hero-boutique.jpg')}
          alt="Mộc Hoa Atelier — Hoa nghệ thuật tối giản"
          initial={{ scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-[68%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/22 to-black/10" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 md:pb-16 lg:px-10">
          <div className="max-w-xl text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
              Mộc Hoa Atelier · Bộ sưu tập mới
            </p>
            <h1 className="mt-2.5 text-4xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              Vẻ đẹp tĩnh tại
              <br />
              từ từng cánh hoa
            </h1>
            <p className="mt-3 text-[14px] leading-relaxed text-white/88 sm:text-[15px]">
              Thiết kế hoa tươi tối giản theo mùa. Đổi phiên bản màu sắc trực quan, gửi yêu cầu
              đặt hoa thủ công trong vài giây.
            </p>
            <p className="tabular-price mt-3 text-[15px] font-bold text-white">
              Chỉ từ {formatPrice(minAllPrice)}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/collections"
                id="hero-cta-collections"
                className="inline-flex h-11 items-center gap-2 bg-white px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#EAEAEA]"
              >
                Khám phá bộ sưu tập
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
              <Link
                to="/booking"
                id="hero-cta-booking"
                className="inline-flex h-11 items-center border border-white/80 bg-black/25 px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-black"
              >
                Đặt hoa ngay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Category Strip (Horizontal scroll on mobile, balanced grid on desktop) */}
      <section className="border-b border-[#E0E0E0] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex gap-3 overflow-x-auto md:grid md:grid-cols-6 md:gap-4">
            <Link
              to="/collections"
              className="group flex w-24 shrink-0 flex-col items-center text-center md:w-auto"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F4F4F4]">
                <img
                  src={assetUrl('/images/about-atelier.jpg')}
                  alt="Tất cả mẫu hoa"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <span className="mt-2 text-[12px] font-semibold text-black">Tất cả</span>
            </Link>

            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/collections?category=${cat.id}`}
                className="group flex w-24 shrink-0 flex-col items-center text-center md:w-auto"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#F4F4F4]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="mt-2 text-[12px] font-medium text-[#1B1B1B] group-hover:text-black">
                  {cat.name.replace(/^Hoa\s+/i, '')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Stacked Full-Bleed Editorial Banners (Uniqlo continuous vertical scroll) */}
      <section className="flex flex-col gap-1 bg-white md:grid md:grid-cols-2 md:gap-1">
        {FULL_BLEED_BANNERS.map((banner, idx) => (
          <motion.article
            key={banner.id}
            initial={{ opacity: 0.92 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: (idx % 2) * 0.05 }}
            className="group relative h-[80svh] min-h-[480px] w-full overflow-hidden bg-[#EAEAEA] md:h-[72vh] md:min-h-[520px]"
          >
            <img
              src={banner.image}
              alt={banner.title}
              loading="lazy"
              style={{ objectPosition: banner.objectPosition ?? 'center' }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8 lg:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                {banner.eyebrow}
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
                {banner.title}
              </h2>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/85 sm:text-[14px]">
                {banner.description}
              </p>
              <p className="tabular-price mt-2.5 text-[14px] font-bold text-white">
                {banner.priceLabel}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to={banner.ctaTo}
                  className="inline-flex h-10 items-center bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#EAEAEA]"
                >
                  {banner.ctaLabel}
                </Link>
                {banner.secondaryLabel && banner.secondaryTo && (
                  <Link
                    to={banner.secondaryTo}
                    className="inline-flex h-10 items-center border border-white/75 px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black"
                  >
                    {banner.secondaryLabel}
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      {/* 4. 4-Column Desktop / 2-Column Mobile Flat Catalog Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Tất cả thiết kế"
          title="Mẫu hoa nổi bật"
          subtitle="Chọn ô màu bên dưới mỗi mẫu hoa để xem trước phiên bản trực tiếp ngay trên trang."
          action={
            <Link
              to="/collections"
              className="editorial-link text-[12px] font-semibold uppercase tracking-[0.1em] text-black"
            >
              Xem toàn bộ <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4">
          {flowerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Brand Story Band (Flat Uniqlo Split) */}
      <section className="border-t border-[#E0E0E0] bg-[#F4F4F4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden bg-[#EAEAEA] md:aspect-auto md:min-h-[460px]">
            <img
              src={assetUrl('/images/brand-story.jpg')}
              alt="Nghệ nhân cắm hoa thủ công tại Mộc Hoa Atelier"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 md:px-14 lg:px-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
              Triết lý thiết kế
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-black sm:text-4xl">
              Đơn giản, tự nhiên và được kết thủ công mỗi sáng
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.75] text-[#444444]">
              Mỗi thiết kế tại Mộc Hoa Atelier ưu tiên độ tươi nguyên bản của hoa Đà Lạt & Hà
              Lan, giấy gói linen mộc và bình gốm tái sử dụng. Chúng tôi gửi ảnh thực tế để bạn
              duyệt trước khi giao tận nơi.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[#DCDCDC] pt-6 text-[13px]">
              <div>
                <p className="font-bold text-black">Hoa tươi tuyển chọn</p>
                <p className="mt-1 text-xs text-[#666666]">Nhập mới mỗi sáng sớm</p>
              </div>
              <div>
                <p className="font-bold text-black">Duyệt ảnh trước giao</p>
                <p className="mt-1 text-xs text-[#666666]">Cam kết đúng tông màu</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex h-11 items-center border border-black bg-white px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-black hover:text-white"
              >
                Tìm hiểu thêm
              </Link>
              <Link
                to="/booking"
                className="inline-flex h-11 items-center bg-black px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#333333]"
              >
                Yêu cầu đặt hoa
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clean Monochrome CTA Strip */}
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
