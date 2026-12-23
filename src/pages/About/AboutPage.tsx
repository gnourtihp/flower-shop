import { assetUrl } from '../../utils/format';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { SectionHeading } from '../../components/common/SectionHeading';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const VALUES = [
  {
    number: '01',
    title: 'Tự nhiên & Tĩnh tại',
    description:
      'Chúng tôi tôn trọng dáng mọc vốn có của từng cành lá, ưu tiên khoảng thở tự nhiên thay vì nhồi nhét cầu kỳ.',
  },
  {
    number: '02',
    title: 'Nguồn hoa tuyển chọn',
    description:
      'Hợp tác trực tiếp với các vườn hoa bền vững tại Đà Lạt và nhà nhập khẩu hoa Hà Lan uy tín để mỗi bông hoa đều đạt độ tươi cao nhất.',
  },
  {
    number: '03',
    title: 'Vật liệu mộc bền vững',
    description:
      'Nói không với nilon bóng và xốp kém thân thiện; thay thế bằng giấy linen, ruy-băng lụa nhuộm thủ công và bình gốm tái sử dụng.',
  },
  {
    number: '04',
    title: 'Chăm chút từng lời nhắn',
    description:
      'Mỗi đơn đặt hoa đều được tư vấn riêng theo câu chuyện, gửi ảnh duyệt thực tế trước khi giao đến tận tay người nhận.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'Về chúng tôi',
    'Câu chuyện, triết lý thẩm mỹ và tinh thần thủ công đứng sau những thiết kế hoa tại Mộc Hoa Atelier.'
  );

  return (
    <PageTransition>
      {/* Editorial Intro */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-10 lg:pb-28 lg:pt-36">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#85847D]">
              Về chúng tôi · Est. 2021
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.08] text-[#292B26] sm:text-5xl lg:text-[4rem]">
              Một xưởng hoa nhỏ nuôi dưỡng vẻ đẹp <em className="italic font-normal text-[#405343]">chậm rãi</em>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.85] text-[#57564F]">
              Mộc Hoa Atelier ra đời từ niềm yêu thích sự mộc mạc của thiên nhiên và tinh thần thẩm
              mỹ tối giản. Giữa nhịp sống hối hả của thành phố, chúng tôi muốn tạo nên một góc nhỏ
              nơi con người dừng lại, hít thở hương hoa tươi và gửi trao những điều dịu dàng nhất.
            </p>
          </div>
        </div>

        {/* Large Dual Photography Showcase */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <div className="aspect-[3/4] overflow-hidden bg-[#EFEAE1]">
              <img
                src={assetUrl("/images/about-atelier.jpg")}
                alt="Không gian trưng bày Mộc Hoa Atelier ngập tràn ánh sáng tự nhiên"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#85847D]">
              Không gian showroom tại 42 Nguyễn Du, Quận 1, TP. Hồ Chí Minh.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col justify-between gap-8 md:col-span-7"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
              <img
                src={assetUrl("/images/brand-story.jpg")}
                alt="Nghệ nhân cắm hoa tại bàn gỗ phủ vải linen"
                className="h-full w-full object-cover"
              />
            </div>
            <blockquote className="border-l-2 border-[#C99D9B] pl-6 font-serif text-2xl italic leading-snug text-[#292B26] sm:text-3xl">
              “Hoa đẹp nhất không phải khi rực rỡ nhất, mà là khi chúng phản chiếu đúng cảm xúc
              chân thành của người trao và người nhận.”
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="border-y border-[#DED8CC] bg-[#EFEAE1]/55 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Triết lý sáng tạo"
            title="Bốn giá trị định hình từng tác phẩm"
            subtitle="Từ khâu chọn cành hoa sáng sớm đến lúc đặt tấm thiệp viết tay lên lớp giấy linen, mọi chi tiết đều được nâng niu."
          />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
            {VALUES.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="border-t border-[#DED8CC] pt-7"
              >
                <span className="font-serif text-3xl text-[#C99D9B]">{item.number}</span>
                <h3 className="mt-3 font-serif text-2xl text-[#292B26] sm:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-[1.8] text-[#57564F]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Detail + CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#85847D]">
              Dịch vụ tại Atelier
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-[#292B26] sm:text-4xl">
              Đồng hành cùng những dịp ý nghĩa
            </h2>
            <ul className="mt-6 divide-y divide-[#DED8CC] border-y border-[#DED8CC] text-sm text-[#4A4942]">
              <li className="py-3.5">Bó hoa & bình hoa nghệ thuật tặng sinh nhật, kỷ niệm</li>
              <li className="py-3.5">Hoa cưới cầm tay cô dâu & trang trí tiệc thân mật</li>
              <li className="py-3.5">Kệ hoa khai trương phong cách kiến trúc hiện đại</li>
              <li className="py-3.5">Thiết kế hoa định kỳ cho không gian sống, spa & showroom</li>
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="inline-flex h-12 items-center gap-2 bg-[#405343] px-7 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors hover:bg-[#314033]"
              >
                Đặt hoa thiết kế riêng <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <Link
                to="/collections"
                className="inline-flex h-12 items-center border border-[#D4CEC2] px-7 text-xs font-medium uppercase tracking-[0.14em] text-[#292B26] transition-colors hover:border-[#405343] hover:text-[#405343]"
              >
                Xem bộ sưu tập
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
              <img
                src={assetUrl("/images/atelier-craft-detail.jpg")}
                alt="Chi tiết bình hoa hồng vườn thủ công tại xưởng Mộc Hoa"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
