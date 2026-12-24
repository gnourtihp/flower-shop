import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { cn } from '../../utils/format';

function InstagramGlyph() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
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

interface FooterSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function Footer() {
  const [openId, setOpenId] = useState<string | null>(null);

  const sections: FooterSection[] = [
    {
      id: 'explore',
      title: 'Khám phá',
      content: (
        <ul className="space-y-2.5 text-[13px] text-[#444444]">
          <li>
            <Link to="/" className="hover:text-black hover:underline">
              Trang chủ
            </Link>
          </li>
          <li>
            <Link to="/collections" className="hover:text-black hover:underline">
              Tất cả bộ sưu tập
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-black hover:underline">
              Về chúng tôi
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-black hover:underline">
              Liên hệ & Showroom
            </Link>
          </li>
          <li>
            <Link to="/booking" className="hover:text-black hover:underline">
              Yêu cầu đặt hoa
            </Link>
          </li>
        </ul>
      ),
    },
    {
      id: 'collections',
      title: 'Bộ sưu tập',
      content: (
        <ul className="space-y-2.5 text-[13px] text-[#444444]">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/collections?category=${cat.id}`}
                className="hover:text-black hover:underline"
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'contact',
      title: 'Showroom & Liên hệ',
      content: (
        <ul className="space-y-2.5 text-[13px] text-[#444444]">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B1B1B]" strokeWidth={1.6} />
            <span>42 Nguyễn Du, P. Bến Nghé, Quận 1, TP. HCM</span>
          </li>
          <li className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#1B1B1B]" strokeWidth={1.6} />
            <span>0908 612 489</span>
          </li>
          <li className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#1B1B1B]" strokeWidth={1.6} />
            <span>hello@mochoaatelier.vn</span>
          </li>
          <li className="pt-1 text-xs text-[#666666]">
            08:00 – 20:00 (Thứ Hai – Chủ Nhật)
          </li>
        </ul>
      ),
    },
  ];

  return (
    <footer className="border-t border-[#E0E0E0] bg-[#F4F4F4] pb-16 text-[#1B1B1B] md:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Brand block */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center bg-black text-[11px] font-bold tracking-tight text-white">
                MH
              </span>
              <span className="text-[14px] font-bold uppercase tracking-[0.14em] text-black">
                Mộc Hoa Atelier
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#666666]">
              Không gian thiết kế hoa nghệ thuật tối giản. Tuyển chọn theo mùa và kết thủ công
              theo từng yêu cầu riêng.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-[#D4D4D4] bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                <InstagramGlyph />
              </a>
              <a
                href="mailto:hello@mochoaatelier.vn"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center border border-[#D4D4D4] bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href="tel:0908612489"
                aria-label="Điện thoại"
                className="flex h-9 w-9 items-center justify-center border border-[#D4D4D4] bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Desktop columns */}
          <div className="hidden md:col-span-8 md:grid md:grid-cols-3 md:gap-8">
            {sections.map((sec) => (
              <div key={sec.id}>
                <h3 className="mb-4 text-[12px] font-bold uppercase tracking-[0.08em] text-black">
                  {sec.title}
                </h3>
                {sec.content}
              </div>
            ))}
          </div>

          {/* Mobile collapsible accordions (Uniqlo mobile signature) */}
          <div className="divide-y divide-[#DCDCDC] border-y border-[#DCDCDC] md:hidden">
            {sections.map((sec) => {
              const isOpen = openId === sec.id;
              return (
                <div key={sec.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : sec.id)}
                    className="flex w-full items-center justify-between py-4 text-left text-[13px] font-semibold uppercase tracking-[0.06em] text-black"
                  >
                    <span>{sec.title}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                  {isOpen && <div className="pb-5">{sec.content}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#E0E0E0] pt-6 text-[11px] text-[#666666] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} Mộc Hoa Atelier. Bảo lưu mọi quyền.</p>
          <p>Giao hoa thủ công tận nơi tại TP. Hồ Chí Minh</p>
        </div>
      </div>
    </footer>
  );
}
