import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Accordion, type AccordionItem } from '../../components/common/Accordion';
import { PageTransition } from '../../components/common/PageTransition';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {cn, assetUrl } from '../../utils/format';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Vui lòng nhập họ và tên.'),
  contact: z.string().trim().min(6, 'Vui lòng nhập số điện thoại hoặc email liên hệ.'),
  topic: z.string().min(1, 'Vui lòng chọn chủ đề.'),
  message: z.string().trim().min(10, 'Vui lòng chia sẻ thêm ít nhất 10 ký tự.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'faq-lead-time',
    title: 'Tôi cần đặt hoa trước bao lâu?',
    content: (
      <p>
        Với các mẫu hoa bó và bình gốm có sẵn, bạn chỉ cần đặt trước tối thiểu 3 giờ để tiệm
        chuẩn bị và giao trong ngày. Riêng hoa cưới, kệ khai trương hoặc hoa nhập khẩu như mẫu
        đơn, tulip, bạn nên đặt trước 1–5 ngày để tiệm tuyển chọn lô hoa đẹp nhất.
      </p>
    ),
  },
  {
    id: 'faq-preview',
    title: 'Tiệm có gửi ảnh hoa trước khi giao không?',
    content: (
      <p>
        Có. Trước khi shipper rời tiệm, đội ngũ nghệ nhân luôn chụp ảnh thành phẩm dưới ánh sáng
        tự nhiên để gửi bạn kiểm tra và duyệt qua Zalo hoặc điện thoại.
      </p>
    ),
  },
  {
    id: 'faq-custom',
    title: 'Tôi có thể đổi màu hoa hoặc loại giấy gói không?',
    content: (
      <p>
        Hoàn toàn có thể. Mỗi thiết kế tại Mộc Hoa đều có nhiều phiên bản màu sắc sẵn có; ngoài
        ra bạn có thể ghi chú yêu cầu riêng về sắc ruy-băng, kiểu bình gốm hoặc nội dung thiệp
        trong biểu mẫu đặt hoa.
      </p>
    ),
  },
  {
    id: 'faq-payment',
    title: 'Website có hỗ trợ thanh toán trực tuyến không?',
    content: (
      <p>
        Mộc Hoa Atelier hoạt động theo mô hình showroom và nhận yêu cầu đặt hoa thủ công. Sau khi
        nhận được yêu cầu, tiệm sẽ liên hệ xác nhận tình trạng hoa tươi trong ngày và hướng dẫn
        chuyển khoản hoặc thanh toán khi nhận hoa.
      </p>
    ),
  },
];

export function ContactPage() {
  useDocumentTitle(
    'Liên hệ',
    'Liên hệ Mộc Hoa Atelier tại Quận 1, TP. Hồ Chí Minh để được tư vấn thiết kế hoa theo yêu cầu, hoa cưới và sự kiện.'
  );

  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      contact: '',
      topic: 'Tư vấn đặt hoa theo yêu cầu',
      message: '',
    },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setSent(true);
    reset();
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-10 lg:pb-28 lg:pt-36">
        <div className="border-b border-[#DED8CC] pb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#85847D]">
            Liên hệ & Showroom
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#292B26] sm:text-5xl lg:text-6xl">
            Ghé thăm hoặc trò chuyện cùng chúng tôi
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#57564F]">
            Dù là một bó hoa nhỏ cho ngày bình thường hay không gian hoa trọn vẹn cho ngày trọng
            đại, Mộc Hoa luôn sẵn sàng lắng nghe.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Contact Details + Image */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-5 text-sm text-[#4A4942]">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#85847D]">
                    Địa chỉ showroom
                  </p>
                  <p className="mt-1 text-[15px] text-[#292B26]">
                    42 Nguyễn Du, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#85847D]">
                    Hotline & Zalo
                  </p>
                  <p className="mt-1 text-[15px] text-[#292B26]">0908 612 489</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#85847D]">
                    Email
                  </p>
                  <p className="mt-1 text-[15px] text-[#292B26]">hello@mochoaatelier.vn</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#85847D]">
                    Giờ mở cửa
                  </p>
                  <p className="mt-1 text-[15px] text-[#292B26]">
                    08:00 – 20:00 (Thứ Hai – Chủ Nhật)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#405343]"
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
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#85847D]">
                    Mạng xã hội
                  </p>
                  <p className="mt-1 text-[15px] text-[#292B26]">@mochoaatelier</p>
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
              <img
                src={assetUrl("/images/about-atelier.jpg")}
                alt="Không gian Mộc Hoa Atelier"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#EFEAE1]/65 p-7 sm:p-10">
              <h2 className="font-serif text-3xl text-[#292B26]">Gửi lời nhắn cho tiệm</h2>
              <p className="mt-2 text-sm text-[#85847D]">
                Chúng tôi thường phản hồi trong vòng 1 giờ trong khung giờ mở cửa.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 border border-[#DED8CC] bg-[#F8F6F1] p-8 text-center"
                >
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#405343]"
                    strokeWidth={1.5}
                  />
                  <p className="mt-4 font-serif text-2xl text-[#292B26]">
                    Đã nhận được lời nhắn của bạn
                  </p>
                  <p className="mt-2 text-sm text-[#57564F]">
                    Cảm ơn bạn đã liên hệ Mộc Hoa Atelier. Chúng tôi sẽ phản hồi sớm nhất có thể.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 border border-[#405343] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#405343] transition-colors hover:bg-[#405343] hover:text-[#F8F6F1]"
                  >
                    Gửi lời nhắn khác
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
                      >
                        Họ và tên *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Trần Gia Bảo"
                        {...register('fullName')}
                        className={cn(
                          'h-12 w-full border bg-[#F8F6F1]/70 px-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                          errors.fullName ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
                        )}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
                      >
                        Số điện thoại / Email *
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        placeholder="0908 612 489"
                        {...register('contact')}
                        className={cn(
                          'h-12 w-full border bg-[#F8F6F1]/70 px-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                          errors.contact ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
                        )}
                      />
                      {errors.contact && (
                        <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.contact.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
                    >
                      Chủ đề *
                    </label>
                    <select
                      id="contact-topic"
                      {...register('topic')}
                      className="h-12 w-full border border-[#D4CEC2] bg-[#F8F6F1]/70 px-3.5 text-sm text-[#292B26] focus:border-[#405343] focus:outline-none"
                    >
                      <option value="Tư vấn đặt hoa theo yêu cầu">Tư vấn đặt hoa theo yêu cầu</option>
                      <option value="Hoa cưới & Sự kiện">Hoa cưới & Sự kiện</option>
                      <option value="Hoa doanh nghiệp định kỳ">Hoa doanh nghiệp định kỳ</option>
                      <option value="Khác">Câu hỏi khác</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
                    >
                      Nội dung *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Chia sẻ dịp đặc biệt, tông màu bạn yêu thích hoặc câu hỏi dành cho tiệm..."
                      {...register('message')}
                      className={cn(
                        'w-full resize-none border bg-[#F8F6F1]/70 p-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                        errors.message ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-12 w-full items-center justify-center gap-2 bg-[#405343] text-xs font-medium uppercase tracking-[0.16em] text-[#F8F6F1] transition-colors hover:bg-[#314033] disabled:opacity-65 sm:w-auto sm:px-10"
                  >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Gửi lời nhắn
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-24 max-w-3xl">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#85847D]">
              Câu hỏi thường gặp
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#292B26] sm:text-4xl">
              Thông tin hữu ích trước khi đặt hoa
            </h2>
          </div>
          <Accordion items={FAQ_ITEMS} defaultOpenId="faq-lead-time" />
        </div>
      </section>
    </PageTransition>
  );
}
