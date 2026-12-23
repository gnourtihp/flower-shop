import { useSearchParams } from 'react-router-dom';
import { BookingForm } from '../../components/booking/BookingForm';
import { PageTransition } from '../../components/common/PageTransition';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function BookingPage() {
  useDocumentTitle(
    'Yêu cầu đặt hoa',
    'Gửi yêu cầu đặt hoa tại Mộc Hoa Atelier — lựa chọn mẫu hoa, phiên bản màu sắc và thời gian giao mong muốn.'
  );

  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') ?? undefined;
  const variantParam = searchParams.get('variant') ?? undefined;

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-10 lg:pb-32 lg:pt-36">
        <div className="border-b border-[#DED8CC] pb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#85847D]">
            Đặt hoa theo yêu cầu
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#292B26] sm:text-5xl lg:text-6xl">
            Yêu cầu đặt hoa
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#57564F]">
            Điền thông tin bên dưới để nghệ nhân Mộc Hoa chuẩn bị riêng mẫu hoa bạn yêu thích.
            Bạn có thể thay đổi phiên bản màu sắc ngay tại đây trước khi gửi yêu cầu — chưa cần
            thanh toán trực tuyến.
          </p>
        </div>

        <div className="mt-12">
          <BookingForm
            products={flowerProducts}
            initialProductId={productParam}
            initialVariantId={variantParam}
          />
        </div>
      </section>
    </PageTransition>
  );
}
