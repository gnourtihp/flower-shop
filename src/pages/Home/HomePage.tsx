import { assetUrl } from '../../utils/format';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ProductCard } from '../../components/products/ProductCard';
import { categories } from '../../data/categories';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Tiệm Hoa Nghệ Thuật & Thiết Kế Theo Yêu Cầu',
    'Mộc Hoa Atelier — Không gian trưng bày hoa nghệ thuật cao cấp với những thiết kế tinh tế cho sinh nhật, kỷ niệm, ngày cưới và khai trương.'
  );

  const featuredProducts = flowerProducts.filter((p) => p.featured);

  return (
    <PageTransition>
      {/* 1. Editorial Hero Section */}
      <section className="relative min-h-[92vh] w-full overflow-hidden bg-[#EFEAE1]">
        {/* Background Hero Image */}
        <motion.div
          initial={{ scale: 1.05, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={assetUrl("/images/hero-boutique.jpg")}
            alt="Bình hoa nghệ thuật tại Mộc Hoa Atelier"
            className="h-full w-full object-cover object-center lg:object-[62%_center]"
          />
          {/* Subtle warm left scrim for flawless typography readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F1]/92 via-[#F8F6F1]/68 to-transparent md:from-[#F8F6F1]/82 md:via-[#F8F6F1]/36 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F8F6F1] to-transparent" />
        </motion.div>

        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32 lg:justify-center lg:px-10 lg:pb-16">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#405343]"
            >
              Mộc Hoa Atelier · TP. Hồ Chí Minh
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[3.1rem] leading-[1.06] tracking-[-0.02em] text-[#292B26] sm:text-6xl lg:text-[4.65rem]"
            >
              Vẻ đẹp tĩnh tại
              <br />
              từ <em className="italic font-normal text-[#405343]">từng cánh hoa</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35 }}
              className="mt-6 max-w-md text-[15px] leading-[1.75] text-[#4A4942]"
            >
              Không gian thiết kế hoa nghệ thuật thủ công, nơi mỗi bó hoa được tuyển chọn theo mùa
              và kết nên bằng sự lắng đọng dành riêng cho những khoảnh khắc đáng nhớ.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/collections"
                id="hero-cta-collections"
                className="inline-flex h-12 items-center gap-2.5 bg-[#405343] px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors duration-300 hover:bg-[#314033]"
              >
                Khám phá bộ sưu tập
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <Link
                to="/booking"
                id="hero-cta-booking"
                className="inline-flex h-12 items-center border border-[#292B26]/30 bg-[#F8F6F1]/55 px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-[#292B26] backdrop-blur-sm transition-colors duration-300 hover:border-[#405343] hover:text-[#405343]"
              >
                Liên hệ đặt hoa
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections (Editorial Asymmetrical Grid) */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading
          eyebrow="Bộ sưu tập nổi bật"
          title="Thiết kế dành cho từng dấu ấn"
          subtitle="Từ những bó hoa tình yêu nồng nàn đến kệ hoa khai trương kiến trúc tối giản, khám phá các dòng thiết kế chủ đạo tại Mộc Hoa."
          action={
            <Link
              to="/collections"
              className="editorial-link text-[12px] font-medium uppercase tracking-[0.16em] text-[#405343]"
            >
              Xem tất cả <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {categories.map((category, idx) => {
            const colSpan =
              idx === 0
                ? 'lg:col-span-5'
                : idx === 1
                ? 'lg:col-span-7'
                : 'lg:col-span-4';
            const aspect =
              idx === 0
                ? 'aspect-[4/5]'
                : idx === 1
                ? 'aspect-[4/5] lg:aspect-[16/10]'
                : 'aspect-[3/4]';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={colSpan}
              >
                <Link
                  to={`/collections?category=${category.id}`}
                  className="group relative block h-full overflow-hidden bg-[#EFEAE1]"
                >
                  <div className={`w-full overflow-hidden ${aspect}`}>
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292B26]/65 via-[#292B26]/10 to-transparent transition-opacity duration-500 group-hover:from-[#292B26]/75" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F8F6F1]/75">
                        {category.englishName}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-[#F8F6F1] sm:text-3xl">
                        {category.name}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#F8F6F1]/40 text-[#F8F6F1] transition-colors duration-300 group-hover:border-[#F8F6F1] group-hover:bg-[#F8F6F1] group-hover:text-[#292B26]">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Products with inline variant previews */}
      <section className="bg-[#EFEAE1]/45 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Tuyển chọn từ nghệ nhân"
            title="Những thiết kế được yêu thích nhất"
            subtitle="Chạm vào các ảnh nhỏ bên dưới từng mẫu hoa để xem trước sắc màu và lựa chọn phiên bản phù hợp trước khi xem chi tiết."
            action={
              <Link
                to="/collections"
                className="editorial-link text-[12px] font-medium uppercase tracking-[0.16em] text-[#405343]"
              >
                Khám phá bộ sưu tập <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brand Story (Editorial Split Layout) */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
              <img
                src={assetUrl("/images/brand-story.jpg")}
                alt="Nghệ nhân đang cắm hoa thủ công tại xưởng Mộc Hoa Atelier"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Subtle overlapping editorial frame */}
            <div className="hidden bg-[#F8F6F1] p-6 sm:block lg:absolute lg:-bottom-8 lg:-right-8 lg:max-w-[260px] lg:border lg:border-[#DED8CC]">
              <p className="font-serif text-4xl text-[#405343]">05+</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57564F]">
                Năm đồng hành cùng nghệ thuật cắm hoa tự nhiên và những khoảnh khắc ý nghĩa.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pl-4"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#85847D]">
              Câu chuyện thương hiệu
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-[#292B26] sm:text-4xl lg:text-[2.7rem]">
              Mỗi bông hoa đều mang một nhịp thở riêng
            </h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-[#57564F]">
              Tại Mộc Hoa Atelier, chúng tôi không tin vào những khuôn mẫu đóng sẵn. Mỗi sáng,
              từng cành hồng vườn, mẫu đơn hay tulip được lựa chọn cẩn trọng từ các nông trại Đà
              Lạt và Hà Lan theo đúng độ nở đẹp nhất của mùa.
            </p>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#57564F]">
              Với giấy gói linen thô mộc, bình gốm men mờ thủ công và bố cục giàu khoảng thở,
              chúng tôi mong muốn gửi gắm sự ấm áp, tinh tế và chân thành đến tận tay người nhận.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-6 border-t border-[#DED8CC] pt-7">
              <div>
                <p className="font-serif text-xl text-[#292B26]">Hoa tươi mỗi ngày</p>
                <p className="mt-1 text-xs leading-relaxed text-[#85847D]">
                  Tuyển chọn thủ công mỗi sáng sớm
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#292B26]">Thiết kế độc bản</p>
                <p className="mt-1 text-xs leading-relaxed text-[#85847D]">
                  Phối màu riêng theo từng lời nhắn
                </p>
              </div>
            </div>

            <div className="mt-9">
              <Link
                to="/about"
                className="editorial-link text-[12px] font-medium uppercase tracking-[0.16em] text-[#405343]"
              >
                Đọc thêm về Mộc Hoa <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Moody Editorial CTA Section */}
      <section className="relative overflow-hidden bg-[#292B26]">
        <img
          src={assetUrl("/images/cta-floral.jpg")}
          alt="Đặt thiết kế hoa theo yêu cầu tại Mộc Hoa Atelier"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#292B26]/92 via-[#292B26]/65 to-[#292B26]/20" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#DFC2C0]">
              Thiết kế riêng theo yêu cầu
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-[#F8F6F1] sm:text-5xl">
              Bạn đang tìm một bó hoa mang dấu ấn của riêng mình?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#F8F6F1]/78">
              Chia sẻ với chúng tôi dịp đặc biệt, tông màu bạn yêu thích hoặc nguồn cảm hứng của
              bạn — đội ngũ nghệ nhân sẽ tư vấn và tạo nên thiết kế phù hợp nhất.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/booking"
                id="cta-banner-booking"
                className="inline-flex h-12 items-center gap-2.5 bg-[#F8F6F1] px-8 text-[12px] font-medium uppercase tracking-[0.14em] text-[#292B26] transition-colors duration-300 hover:bg-[#EFEAE1]"
              >
                Gửi yêu cầu đặt hoa
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-12 items-center border border-[#F8F6F1]/40 px-8 text-[12px] font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors duration-300 hover:bg-[#F8F6F1]/10"
              >
                Tư vấn trực tiếp
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
