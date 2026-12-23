import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { SectionHeading } from '../../components/common/SectionHeading';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { assetUrl } from '../../utils/format';

const VALUES = [
  {
    number: '01',
    title: 'Tự nhiên & Tĩnh tại',
    description:
      'Tôn trọng dáng mọc vốn có của từng cành lá, ưu tiên khoảng thở tự nhiên thay vì nhồi nhét cầu kỳ.',
  },
  {
    number: '02',
    title: 'Nguồn hoa tuyển chọn',
    description:
      'Hợp tác trực tiếp với các vườn hoa Đà Lạt và nhà nhập khẩu hoa Hà Lan để đảm bảo độ tươi cao nhất mỗi ngày.',
  },
  {
    number: '03',
    title: 'Vật liệu bền vững',
    description:
      'Ưu tiên giấy linen, ruy-băng lụa nhuộm thủ công và bình gốm stoneware tái sử dụng.',
  },
  {
    number: '04',
    title: 'Duyệt ảnh trước giao',
    description:
      'Mỗi đơn đặt hoa đều được chụp ảnh dưới ánh sáng tự nhiên để bạn kiểm tra trước khi giao tận nơi.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'Về chúng tôi',
    'Câu chuyện, triết lý thiết kế và tinh thần thủ công của Mộc Hoa Atelier.'
  );

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-20 sm:px-6 md:pt-24 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#E0E0E0] pb-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
              Về chúng tôi · Est. 2021
            </p>
            <h1 className="mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-black sm:text-5xl">
              Một xưởng hoa tối giản cho những khoảnh khắc chân thành
            </h1>
          </div>
          <div className="md:col-span-5">
            <p className="text-[14px] leading-[1.75] text-[#444444]">
              Mộc Hoa Atelier ra đời từ niềm yêu thích sự mộc mạc của thiên nhiên và thẩm mỹ tối
              giản Nhật Bản. Chúng tôi tin rằng hoa đẹp nhất khi được thiết kế gọn gàng, có chiều
              sâu và phản chiếu đúng cảm xúc của người trao.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-[#F4F4F4]">
              <img
                src={assetUrl('/images/about-atelier.jpg')}
                alt="Showroom Mộc Hoa Atelier"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2 text-xs text-[#666666]">
              Showroom 42 Nguyễn Du, Quận 1, TP. Hồ Chí Minh.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 md:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-[#F4F4F4]">
              <img
                src={assetUrl('/images/brand-story.jpg')}
                alt="Nghệ nhân cắm hoa thủ công"
                className="h-full w-full object-cover"
              />
            </div>
            <blockquote className="border-l-2 border-black pl-5 text-lg font-medium leading-relaxed text-black sm:text-2xl">
              “Hoa đẹp nhất không phải khi rực rỡ nhất, mà là khi chúng phản chiếu đúng cảm xúc
              chân thành của người trao và người nhận.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E0E0E0] bg-[#F4F4F4] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Giá trị cốt lõi"
            title="Bốn nguyên tắc trong từng thiết kế"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item) => (
              <div key={item.number} className="border-t border-black pt-5">
                <span className="tabular-price text-xs font-bold text-[#666666]">
                  {item.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-black">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#555555]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
              Dịch vụ
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-black sm:text-3xl">
              Đồng hành cùng mọi dịp quan trọng
            </h2>
            <ul className="mt-5 divide-y divide-[#E0E0E0] border-y border-[#E0E0E0] text-[13px] text-[#333333]">
              <li className="py-3">Bó hoa & bình gốm nghệ thuật sinh nhật, kỷ niệm</li>
              <li className="py-3">Hoa cưới cầm tay cô dâu & trang trí tiệc thân mật</li>
              <li className="py-3">Kệ hoa khai trương phong cách kiến trúc hiện đại</li>
              <li className="py-3">Thiết kế hoa định kỳ cho văn phòng, spa & showroom</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="inline-flex h-11 items-center gap-2 bg-black px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#333333]"
              >
                Đặt hoa thiết kế riêng <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
              <Link
                to="/collections"
                className="inline-flex h-11 items-center border border-black px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-black hover:bg-[#F4F4F4]"
              >
                Xem bộ sưu tập
              </Link>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-[#F4F4F4]">
              <img
                src={assetUrl('/images/atelier-craft-detail.jpg')}
                alt="Chi tiết bình hoa thủ công tại xưởng Mộc Hoa"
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
