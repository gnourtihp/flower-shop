import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Loader2, MapPin, Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { flowerService } from '../../services/flowerService';
import type { BookingSubmissionResult, FlowerProduct } from '../../types/flower';
import { cn, formatDateVi, formatPrice, getTodayInputValue } from '../../utils/format';

const bookingSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).'),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^(0|\+84)[0-9\s.-]{8,13}$/, 'Vui lòng nhập số điện thoại hợp lệ (ví dụ: 0908 612 489).'),
  email: z
    .string()
    .trim()
    .email('Địa chỉ email chưa đúng định dạng.')
    .optional()
    .or(z.literal('')),
  productId: z.string().min(1, 'Vui lòng chọn mẫu hoa.'),
  variantId: z.string().min(1, 'Vui lòng chọn phiên bản màu sắc.'),
  quantity: z
    .number({ error: 'Số lượng không hợp lệ.' })
    .int('Số lượng phải là số nguyên.')
    .min(1, 'Số lượng tối thiểu là 1.')
    .max(50, 'Vui lòng liên hệ trực tiếp nếu cần đặt trên 50 sản phẩm.'),
  deliveryDate: z.string().min(1, 'Vui lòng chọn ngày giao hoa mong muốn.'),
  deliveryAddress: z
    .string()
    .trim()
    .min(6, 'Vui lòng nhập địa chỉ giao hoa đầy đủ.'),
  notes: z.string().max(600, 'Ghi chú tối đa 600 ký tự.').optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  products: FlowerProduct[];
  initialProductId?: string;
  initialVariantId?: string;
}

export function BookingForm({
  products,
  initialProductId,
  initialVariantId,
}: BookingFormProps) {
  const defaultProduct =
    products.find((p) => p.id === initialProductId) ?? products[0];
  const defaultVariant =
    defaultProduct.variants.find((v) => v.id === initialVariantId) ??
    defaultProduct.variants[0];

  const [submission, setSubmission] = useState<BookingSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: '',
      phoneNumber: '',
      email: '',
      productId: defaultProduct.id,
      variantId: defaultVariant.id,
      quantity: 1,
      deliveryDate: getTodayInputValue(),
      deliveryAddress: '',
      notes: '',
    },
  });

  const watchedProductId = watch('productId');
  const watchedVariantId = watch('variantId');
  const watchedQuantity = watch('quantity') || 1;

  const selectedProduct =
    products.find((p) => p.id === watchedProductId) ?? defaultProduct;
  const selectedVariant =
    selectedProduct.variants.find((v) => v.id === watchedVariantId) ??
    selectedProduct.variants[0];

  useEffect(() => {
    const belongs = selectedProduct.variants.some((v) => v.id === watchedVariantId);
    if (!belongs) {
      setValue('variantId', selectedProduct.variants[0].id, { shouldValidate: true });
    }
  }, [selectedProduct, watchedVariantId, setValue]);

  useEffect(() => {
    if (initialProductId) {
      const targetProd = products.find((p) => p.id === initialProductId);
      if (targetProd) {
        setValue('productId', targetProd.id);
        const targetVar =
          targetProd.variants.find((v) => v.id === initialVariantId) ??
          targetProd.variants[0];
        setValue('variantId', targetVar.id);
      }
    }
  }, [initialProductId, initialVariantId, products, setValue]);

  const estimatedTotal = selectedVariant.price * watchedQuantity;

  const onSubmit = async (values: BookingFormValues) => {
    const result = await flowerService.submitBookingRequest({
      customerName: values.customerName,
      phoneNumber: values.phoneNumber,
      email: values.email || undefined,
      productId: values.productId,
      variantId: values.variantId,
      quantity: values.quantity,
      deliveryDate: values.deliveryDate,
      deliveryAddress: values.deliveryAddress,
      notes: values.notes || undefined,
    });
    setSubmission(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submission) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-3xl border border-[#E0E0E0] bg-[#F4F4F4] p-6 sm:p-10"
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center bg-black text-white">
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666]">
            Yêu cầu đã được ghi nhận
          </p>
          <h2 className="mt-2 text-2xl font-bold text-black sm:text-3xl">
            Cảm ơn bạn, {submission.payload.customerName}
          </h2>
          <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#555555]">
            Mộc Hoa Atelier sẽ liên hệ lại qua số{' '}
            <strong className="font-semibold text-black">
              {submission.payload.phoneNumber}
            </strong>{' '}
            trong vòng 30 phút để xác nhận tình trạng hoa tươi và chi tiết giao nhận.
          </p>
          <div className="mt-5 border border-black bg-white px-5 py-2 text-xs font-medium tracking-[0.08em] text-black">
            MÃ YÊU CẦU: <strong className="font-bold">{submission.bookingCode}</strong>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#DCDCDC] pt-7 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <div className="aspect-[3/4] overflow-hidden bg-white">
              <img
                src={selectedVariant.thumbnail}
                alt={`${selectedProduct.name} — ${selectedVariant.name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-3 text-sm sm:col-span-8">
            <p className="text-xl font-bold text-black">{selectedProduct.name}</p>
            <div className="flex items-center gap-2 text-[#555555]">
              <span
                className="h-3 w-3 border border-black/15"
                style={{ backgroundColor: selectedVariant.color }}
              />
              <span>Phiên bản: {selectedVariant.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 border-y border-[#DCDCDC] py-4 text-xs sm:text-sm">
              <div>
                <p className="text-[#666666]">Số lượng</p>
                <p className="mt-0.5 font-semibold text-black">
                  {submission.payload.quantity} sản phẩm
                </p>
              </div>
              <div>
                <p className="text-[#666666]">Ngày giao dự kiến</p>
                <p className="mt-0.5 font-semibold text-black">
                  {formatDateVi(submission.payload.deliveryDate)}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-[#666666]">Địa chỉ giao hoa</p>
                <p className="mt-0.5 font-semibold text-black">
                  {submission.payload.deliveryAddress}
                </p>
              </div>
              {submission.payload.notes && (
                <div className="col-span-2">
                  <p className="text-[#666666]">Ghi chú thêm</p>
                  <p className="mt-0.5 text-[#444444]">{submission.payload.notes}</p>
                </div>
              )}
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#666666]">
                Ước tính tham khảo
              </span>
              <span className="tabular-price text-2xl font-bold text-black">
                {formatPrice(estimatedTotal)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => {
              setSubmission(null);
              reset({
                productId: selectedProduct.id,
                variantId: selectedVariant.id,
                quantity: 1,
                deliveryDate: getTodayInputValue(),
                customerName: '',
                phoneNumber: '',
                email: '',
                deliveryAddress: '',
                notes: '',
              });
            }}
            className="h-11 border border-black bg-white px-7 text-xs font-semibold uppercase tracking-[0.1em] text-black hover:bg-[#EAEAEA]"
          >
            Gửi yêu cầu mới
          </button>
          <Link
            to="/collections"
            className="flex h-11 items-center justify-center bg-black px-7 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#333333]"
          >
            Tiếp tục xem bộ sưu tập
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Left: Form Inputs */}
      <div className="space-y-9 lg:col-span-7">
        {/* Section 1 */}
        <section className="space-y-5">
          <h2 className="border-b border-black pb-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-black">
            1. Lựa chọn mẫu hoa
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-product"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Mẫu hoa *
              </label>
              <select
                id="booking-product"
                {...register('productId')}
                className="h-11 w-full border border-[#C4C4C4] bg-white px-3 text-sm text-black focus:border-black focus:outline-none"
              >
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-quantity"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Số lượng *
              </label>
              <div className="flex h-11 items-center border border-[#C4C4C4] bg-white">
                <button
                  type="button"
                  aria-label="Giảm số lượng"
                  onClick={() =>
                    setValue('quantity', Math.max(1, watchedQuantity - 1), {
                      shouldValidate: true,
                    })
                  }
                  className="flex h-full w-11 items-center justify-center text-black hover:bg-[#F4F4F4]"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
                <input
                  id="booking-quantity"
                  type="number"
                  min={1}
                  max={50}
                  {...register('quantity', { valueAsNumber: true })}
                  className="tabular-price h-full w-full bg-transparent text-center text-sm font-medium text-black focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Tăng số lượng"
                  onClick={() =>
                    setValue('quantity', Math.min(50, watchedQuantity + 1), {
                      shouldValidate: true,
                    })
                  }
                  className="flex h-full w-11 items-center justify-center text-black hover:bg-[#F4F4F4]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
              {errors.quantity && (
                <p className="mt-1 text-xs text-[#B3261E]">{errors.quantity.message}</p>
              )}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]">
              Phiên bản màu sắc *
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {selectedProduct.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() =>
                      setValue('variantId', variant.id, { shouldValidate: true })
                    }
                    className={cn(
                      'flex flex-col overflow-hidden border text-left transition-colors',
                      active
                        ? 'border-black bg-[#F4F4F4]'
                        : 'border-[#E0E0E0] bg-white hover:border-[#8C8C8C]'
                    )}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#F4F4F4]">
                      <img
                        src={variant.thumbnail}
                        alt={variant.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 border border-black/15"
                        style={{ backgroundColor: variant.color }}
                      />
                      <span className="truncate text-[11px] font-medium text-black">
                        {variant.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="space-y-4">
          <h2 className="border-b border-black pb-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-black">
            2. Thông tin người đặt
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-name"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Họ và tên *
              </label>
              <input
                id="booking-name"
                type="text"
                placeholder="Nguyễn Minh Anh"
                {...register('customerName')}
                className={cn(
                  'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                  errors.customerName ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                )}
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-[#B3261E]">{errors.customerName.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Số điện thoại *
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="0908 612 489"
                {...register('phoneNumber')}
                className={cn(
                  'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                  errors.phoneNumber ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                )}
              />
              {errors.phoneNumber && (
                <p className="mt-1 text-xs text-[#B3261E]">{errors.phoneNumber.message}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-email"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Email (không bắt buộc)
            </label>
            <input
              id="booking-email"
              type="email"
              placeholder="minhanh@example.com"
              {...register('email')}
              className={cn(
                'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                errors.email ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
              )}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#B3261E]">{errors.email.message}</p>
            )}
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <h2 className="border-b border-black pb-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-black">
            3. Giao hoa & lời nhắn
          </h2>

          <div>
            <label
              htmlFor="booking-date"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Ngày giao hoa mong muốn *
            </label>
            <input
              id="booking-date"
              type="date"
              min={getTodayInputValue()}
              {...register('deliveryDate')}
              className={cn(
                'h-11 w-full border bg-white px-3 text-sm text-black focus:border-black focus:outline-none',
                errors.deliveryDate ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
              )}
            />
            {errors.deliveryDate && (
              <p className="mt-1 text-xs text-[#B3261E]">{errors.deliveryDate.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-address"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Địa chỉ giao hoa *
            </label>
            <input
              id="booking-address"
              type="text"
              placeholder="Số nhà, tên đường, phường, quận/huyện..."
              {...register('deliveryAddress')}
              className={cn(
                'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                errors.deliveryAddress ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
              )}
            />
            {errors.deliveryAddress && (
              <p className="mt-1 text-xs text-[#B3261E]">{errors.deliveryAddress.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Ghi chú / nội dung thiệp
            </label>
            <textarea
              id="booking-notes"
              rows={4}
              placeholder="Khung giờ giao mong muốn, lời chúc viết trên thiệp, hoặc yêu cầu phối thêm..."
              {...register('notes')}
              className="w-full resize-none border border-[#C4C4C4] bg-white p-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none"
            />
            {errors.notes && (
              <p className="mt-1 text-xs text-[#B3261E]">{errors.notes.message}</p>
            )}
          </div>
        </section>

        <button
          id="booking-submit-btn"
          type="submit"
          disabled={isSubmitting}
          className="flex h-12 w-full items-center justify-center gap-2 bg-black text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#333333] disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang gửi yêu cầu...
            </>
          ) : (
            'Gửi yêu cầu đặt hoa'
          )}
        </button>

        <p className="text-center text-xs text-[#666666]">
          Không yêu cầu thanh toán trực tuyến. Tiệm sẽ gọi xác nhận trước khi thực hiện.
        </p>
      </div>

      {/* Right: Sticky Flat Summary */}
      <aside className="lg:col-span-5">
        <div className="sticky top-20 border border-[#E0E0E0] bg-[#F4F4F4] p-5 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#666666]">
            Tóm tắt yêu cầu
          </p>

          <div className="mt-4 flex gap-4 border-b border-[#DCDCDC] pb-5">
            <div className="aspect-[3/4] w-24 shrink-0 overflow-hidden bg-white sm:w-28">
              <img
                src={selectedVariant.thumbnail}
                alt={`${selectedProduct.name} — ${selectedVariant.name}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <h3 className="text-[15px] font-bold leading-snug text-black">
                {selectedProduct.name}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-[#555555]">
                <span
                  className="h-2.5 w-2.5 border border-black/15"
                  style={{ backgroundColor: selectedVariant.color }}
                />
                <span>{selectedVariant.name}</span>
              </div>
              <p className="tabular-price pt-1 text-sm font-semibold text-black">
                {formatPrice(selectedVariant.price)}
              </p>
              <p className="line-clamp-2 text-[12px] leading-relaxed text-[#666666]">
                {selectedVariant.description}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 border-b border-[#DCDCDC] py-4 text-[13px]">
            <div className="flex items-center justify-between text-[#555555]">
              <span>Số lượng</span>
              <span className="font-semibold text-black">{watchedQuantity}</span>
            </div>
            <div className="flex items-start justify-between gap-4 text-[#555555]">
              <span className="flex shrink-0 items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-black" strokeWidth={1.6} />
                Chuẩn bị
              </span>
              <span className="text-right text-xs text-black">
                {selectedProduct.details.leadTime}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#555555]">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-black" strokeWidth={1.6} />
                Khu vực giao
              </span>
              <span className="text-xs text-black">TP. Hồ Chí Minh</span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#666666]">
              Tạm tính
            </span>
            <span className="tabular-price text-2xl font-bold text-black">
              {formatPrice(estimatedTotal)}
            </span>
          </div>
        </div>
      </aside>
    </form>
  );
}
