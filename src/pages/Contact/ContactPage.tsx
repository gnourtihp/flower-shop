import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Accordion, type AccordionItem } from '../../components/common/Accordion';
import { PageTransition } from '../../components/common/PageTransition';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { assetUrl, cn } from '../../utils/format';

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
        Với các mẫu hoa bó và bình gốm có sẵn, bạn chỉ cần đặt trước tối thiểu 3 giờ để giao
        trong ngày. Riêng hoa cưới, kệ khai trương hoặc hoa nhập khẩu như mẫu đơn, tulip, vui
        lòng đặt trước 1–5 ngày.
      </p>
    ),
  },
  {
    id: 'faq-preview',
    title: 'Tiệm có gửi ảnh hoa trước khi giao không?',
    content: (
      <p>
        Có. Trước khi giao, tiệm luôn chụp ảnh thành phẩm dưới ánh sáng tự nhiên gửi bạn duyệt
        qua Zalo hoặc điện thoại.
      </p>
    ),
  },
  {
    id: 'faq-custom',
    title: 'Tôi có thể đổi màu hoa hoặc loại giấy gói không?',
    content: (
      <p>
        Hoàn toàn có thể. Bạn có thể chọn nhanh các phiên bản màu có sẵn hoặc ghi chú yêu cầu
        riêng về ruy-băng, bình gốm và nội dung thiệp trong trang đặt hoa.
      </p>
    ),
  },
  {
    id: 'faq-payment',
    title: 'Website có hỗ trợ thanh toán trực tuyến không?',
    content: (
      <p>
        Mộc Hoa Atelier hoạt động theo hình thức gửi yêu cầu đặt hoa. Sau khi tiếp nhận, tiệm sẽ
        liên hệ xác nhận tình trạng hoa tươi và hướng dẫn chuyển khoản hoặc thanh toán khi nhận.
      </p>
    ),
  },
];

export function ContactPage() {
  useDocumentTitle(
    'Liên hệ',
    'Liên hệ Mộc Hoa Atelier tại Quận 1, TP. Hồ Chí Minh.'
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
    await new Promise((r) => setTimeout(r, 450));
    setSent(true);
    reset();
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-20 sm:px-6 md:pt-24 lg:px-8">
        <div className="border-b border-[#E0E0E0] pb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
            Liên hệ & Showroom
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-black sm:text-4xl">
            Ghé thăm hoặc liên hệ với chúng tôi
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 text-[13px] text-[#444444]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-black" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#666666]">
                    Địa chỉ
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium text-black">
                    42 Nguyễn Du, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-black" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#666666]">
                    Hotline & Zalo
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium text-black">0908 612 489</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-black" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#666666]">
                    Email
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium text-black">
                    hello@mochoaatelier.vn
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-black" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#666666]">
                    Giờ mở cửa
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium text-black">
                    08:00 – 20:00 (Thứ Hai – Chủ Nhật)
                  </p>
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden bg-[#F4F4F4]">
              <img
                src={assetUrl('/images/about-atelier.jpg')}
                alt="Showroom Mộc Hoa Atelier"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-6 sm:p-9">
              <h2 className="text-xl font-bold text-black sm:text-2xl">Gửi lời nhắn</h2>
              <p className="mt-1 text-[13px] text-[#666666]">
                Phản hồi trong vòng 1 giờ trong khung giờ mở cửa.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 border border-black bg-white p-7 text-center"
                >
                  <CheckCircle2 className="mx-auto h-9 w-9 text-black" strokeWidth={1.6} />
                  <p className="mt-3 text-lg font-bold text-black">
                    Đã nhận được lời nhắn của bạn
                  </p>
                  <p className="mt-1 text-[13px] text-[#555555]">
                    Mộc Hoa Atelier sẽ phản hồi bạn sớm nhất có thể.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 h-10 border border-black px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-black hover:bg-black hover:text-white"
                  >
                    Gửi lời nhắn khác
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                      >
                        Họ và tên *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Trần Gia Bảo"
                        {...register('fullName')}
                        className={cn(
                          'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                          errors.fullName ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                        )}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#B3261E]">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                      >
                        Số điện thoại / Email *
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        placeholder="0908 612 489"
                        {...register('contact')}
                        className={cn(
                          'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                          errors.contact ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                        )}
                      />
                      {errors.contact && (
                        <p className="mt-1 text-xs text-[#B3261E]">{errors.contact.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                    >
                      Chủ đề *
                    </label>
                    <select
                      id="contact-topic"
                      {...register('topic')}
                      className="h-11 w-full border border-[#C4C4C4] bg-white px-3 text-sm text-black focus:border-black focus:outline-none"
                    >
                      <option value="Tư vấn đặt hoa theo yêu cầu">
                        Tư vấn đặt hoa theo yêu cầu
                      </option>
                      <option value="Hoa cưới & Sự kiện">Hoa cưới & Sự kiện</option>
                      <option value="Hoa doanh nghiệp định kỳ">Hoa doanh nghiệp định kỳ</option>
                      <option value="Khác">Câu hỏi khác</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                    >
                      Nội dung *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Chia sẻ dịp đặc biệt, tông màu yêu thích hoặc câu hỏi..."
                      {...register('message')}
                      className={cn(
                        'w-full resize-none border bg-white p-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                        errors.message ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#B3261E]">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-11 w-full items-center justify-center gap-2 bg-black text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#333333] disabled:opacity-60 sm:w-auto sm:px-9"
                  >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Gửi lời nhắn
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold tracking-[-0.02em] text-black">
            Câu hỏi thường gặp
          </h2>
          <Accordion items={FAQ_ITEMS} defaultOpenId="faq-lead-time" />
        </div>
      </section>
    </PageTransition>
  );
}
