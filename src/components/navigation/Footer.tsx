import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

function InstagramGlyph() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const currentYear = CURRENT_YEAR;

  return (
    <footer className="border-t border-[#DED8CC] bg-[#EFEAE1] text-[#292B26]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-3xl font-medium tracking-[0.14em] text-[#292B26]">
                MỘC HOA
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-[#85847D]">
                Atelier
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#57564F]">
              Không gian thiết kế hoa nghệ thuật mang tinh thần tĩnh tại và tự nhiên. Mỗi bó hoa là
              một lời nhắn được kết từ sự nâng niu dành riêng cho khoảnh khắc của bạn.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-[#D4CEC2] text-[#292B26] transition-colors hover:border-[#405343] hover:bg-[#405343] hover:text-[#F8F6F1]"
              >
                <InstagramGlyph />
              </a>
              <a
                href="mailto:hello@mochoaatelier.vn"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center border border-[#D4CEC2] text-[#292B26] transition-colors hover:border-[#405343] hover:bg-[#405343] hover:text-[#F8F6F1]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="tel:0908612489"
                aria-label="Điện thoại"
                className="flex h-9 w-9 items-center justify-center border border-[#D4CEC2] text-[#292B26] transition-colors hover:border-[#405343] hover:bg-[#405343] hover:text-[#F8F6F1]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#85847D]">
              Khám phá
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#292B26]/85">
              <li>
                <Link to="/" className="transition-colors hover:text-[#405343]">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/collections" className="transition-colors hover:text-[#405343]">
                  Tất cả bộ sưu tập
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#405343]">
                  Câu chuyện thương hiệu
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#405343]">
                  Liên hệ & Showroom
                </Link>
              </li>
              <li>
                <Link to="/booking" className="transition-colors hover:text-[#405343]">
                  Yêu cầu đặt hoa
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#85847D]">
              Bộ sưu tập
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#292B26]/85">
              <li>
                <Link to="/collections?category=birthday" className="transition-colors hover:text-[#405343]">
                  Hoa Sinh Nhật
                </Link>
              </li>
              <li>
                <Link to="/collections?category=romantic" className="transition-colors hover:text-[#405343]">
                  Hoa Tình Yêu
                </Link>
              </li>
              <li>
                <Link to="/collections?category=wedding" className="transition-colors hover:text-[#405343]">
                  Hoa Cưới
                </Link>
              </li>
              <li>
                <Link to="/collections?category=opening" className="transition-colors hover:text-[#405343]">
                  Hoa Khai Trương
                </Link>
              </li>
              <li>
                <Link to="/collections?category=seasonal" className="transition-colors hover:text-[#405343]">
                  Hoa Theo Mùa
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#85847D]">
              Thông tin tiệm hoa
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#57564F]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <span>42 Nguyễn Du, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <span>0908 612 489 (Zalo / Hotline)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <span>hello@mochoaatelier.vn</span>
              </li>
              <li className="pt-1 text-xs text-[#85847D]">
                Mở cửa: 08:00 – 20:00 (Thứ Hai – Chủ Nhật)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#DED8CC] pt-7 text-xs text-[#85847D] sm:flex-row sm:items-center">
          <p>© {currentYear} Mộc Hoa Atelier. Bảo lưu mọi quyền.</p>
          <p>Thiết kế hoa nghệ thuật thủ công · Giao hoa tận nơi tại TP. Hồ Chí Minh</p>
        </div>
      </div>
    </footer>
  );
}
