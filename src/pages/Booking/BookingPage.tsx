import { BookingForm } from '../../components/booking/BookingForm';
import { PageTransition } from '../../components/common/PageTransition';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function BookingPage() {
  useDocumentTitle(
    'Đặt hoa theo mẫu riêng',
    'Gửi hình ảnh mẫu hoa bạn mong muốn tại Mộc Hoa Atelier — thiết kế riêng theo phong cách, tone màu và ngân sách của bạn.'
  );

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-8">
        <div className="border-b border-[#E0E0E0] pb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
            Thiết kế hoa theo yêu cầu riêng
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-black sm:text-4xl">
            Đặt hoa theo mẫu mong muốn
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] text-[#666666] sm:text-[14px]">
            Tải lên hình ảnh mẫu hoa bạn yêu thích hoặc mô tả phong cách, tone màu và ngân sách —
            đội ngũ Mộc Hoa sẽ tư vấn loại hoa theo mùa và thực hiện theo đúng mong muốn của bạn.
          </p>
        </div>

        <div className="mt-8">
          <BookingForm />
        </div>
      </section>
    </PageTransition>
  );
}
