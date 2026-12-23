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
      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-8">
        <div className="border-b border-[#E0E0E0] pb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#666666]">
            Đặt hoa theo yêu cầu
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-black sm:text-4xl">
            Yêu cầu đặt hoa
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] text-[#666666] sm:text-[14px]">
            Điền thông tin để tiệm chuẩn bị riêng mẫu hoa bạn chọn. Có thể thay đổi phiên bản màu
            sắc trực tiếp trước khi gửi — không yêu cầu thanh toán trực tuyến.
          </p>
        </div>

        <div className="mt-8">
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
