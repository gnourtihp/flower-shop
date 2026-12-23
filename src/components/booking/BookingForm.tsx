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

  // Ensure variant always belongs to the currently selected product
  useEffect(() => {
    const belongs = selectedProduct.variants.some((v) => v.id === watchedVariantId);
    if (!belongs) {
      setValue('variantId', selectedProduct.variants[0].id, { shouldValidate: true });
    }
  }, [selectedProduct, watchedVariantId, setValue]);

  // Sync if user navigates with new query params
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
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl border border-[#DED8CC] bg-[#EFEAE1]/55 p-8 sm:p-12"
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center bg-[#405343] text-[#F8F6F1]">
            <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[#405343]">
            Yêu cầu đã được ghi nhận
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#292B26] sm:text-4xl">
            Cảm ơn bạn, {submission.payload.customerName}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#57564F]">
            Đội ngũ nghệ nhân Mộc Hoa Atelier sẽ liên hệ lại qua số điện thoại{' '}
            <strong className="font-medium text-[#292B26]">
              {submission.payload.phoneNumber}
            </strong>{' '}
            trong vòng 30 phút để xác nhận tình trạng hoa tươi và chi tiết giao nhận.
          </p>
          <div className="mt-6 border border-[#DED8CC] bg-[#F8F6F1] px-5 py-2.5 text-xs tracking-[0.16em] text-[#292B26]">
            MÃ YÊU CẦU: <strong className="font-semibold">{submission.bookingCode}</strong>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#DED8CC] pt-8 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <div className="aspect-[3/4] overflow-hidden bg-[#EFEAE1]">
              <img
                src={selectedVariant.thumbnail}
                alt={`${selectedProduct.name} — ${selectedVariant.name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-3 text-sm sm:col-span-8">
            <p className="font-serif text-2xl text-[#292B26]">{selectedProduct.name}</p>
            <div className="flex items-center gap-2 text-[#57564F]">
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#292B26]/15"
                style={{ backgroundColor: selectedVariant.color }}
              />
              <span>Phiên bản: {selectedVariant.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 border-y border-[#DED8CC] py-4 text-xs sm:text-sm">
              <div>
                <p className="text-[#85847D]">Số lượng</p>
                <p className="mt-0.5 font-medium text-[#292B26]">
                  {submission.payload.quantity} sản phẩm
                </p>
              </div>
              <div>
                <p className="text-[#85847D]">Ngày giao dự kiến</p>
                <p className="mt-0.5 font-medium text-[#292B26]">
                  {formatDateVi(submission.payload.deliveryDate)}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-[#85847D]">Địa chỉ giao hoa</p>
                <p className="mt-0.5 font-medium text-[#292B26]">
                  {submission.payload.deliveryAddress}
                </p>
              </div>
              {submission.payload.notes && (
                <div className="col-span-2">
                  <p className="text-[#85847D]">Ghi chú thêm</p>
                  <p className="mt-0.5 text-[#57564F]">{submission.payload.notes}</p>
                </div>
              )}
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-xs uppercase tracking-[0.16em] text-[#85847D]">
                Ước tính tham khảo
              </span>
              <span className="font-serif text-2xl text-[#405343]">
                {formatPrice(estimatedTotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#85847D]">
              * Đây là yêu cầu đặt hoa chưa bao gồm thanh toán. Chi phí cuối cùng và phí giao
              hàng sẽ được tiệm xác nhận khi liên hệ.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => {
              setSubmission(null);
              reset({
                ...defaultProduct && { productId: selectedProduct.id },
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
            className="h-12 border border-[#405343] px-7 text-xs font-medium uppercase tracking-[0.14em] text-[#405343] transition-colors hover:bg-[#405343] hover:text-[#F8F6F1]"
          >
            Gửi yêu cầu mới
          </button>
          <Link
            to="/collections"
            className="flex h-12 items-center justify-center bg-[#405343] px-7 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors hover:bg-[#314033]"
          >
            Khám phá thêm bộ sưu tập
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
    >
      {/* Left: Form Inputs */}
      <div className="space-y-10 lg:col-span-7">
        {/* Section 1: Flower Selection */}
        <section className="space-y-5">
          <div className="border-b border-[#DED8CC] pb-3">
            <h2 className="font-serif text-2xl text-[#292B26]">01. Lựa chọn mẫu hoa</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-product"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
              >
                Mẫu hoa *
              </label>
              <select
                id="booking-product"
                {...register('productId')}
                className="h-12 w-full border border-[#D4CEC2] bg-transparent px-3.5 text-sm text-[#292B26] transition-colors focus:border-[#405343] focus:outline-none"
              >
                {products.map((product) => (
                  <option key={product.id} value={product.id} className="bg-[#F8F6F1]">
                    {product.name}
                  </option>
                ))}
              </select>
              {errors.productId && (
                <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.productId.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-quantity"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
              >
                Số lượng *
              </label>
              <div className="flex h-12 items-center border border-[#D4CEC2]">
                <button
                  type="button"
                  aria-label="Giảm số lượng"
                  onClick={() =>
                    setValue('quantity', Math.max(1, watchedQuantity - 1), {
                      shouldValidate: true,
                    })
                  }
                  className="flex h-full w-12 items-center justify-center text-[#292B26] transition-colors hover:bg-[#EFEAE1]"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <input
                  id="booking-quantity"
                  type="number"
                  min={1}
                  max={50}
                  {...register('quantity', { valueAsNumber: true })}
                  className="h-full w-full bg-transparent text-center text-sm text-[#292B26] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Tăng số lượng"
                  onClick={() =>
                    setValue('quantity', Math.min(50, watchedQuantity + 1), {
                      shouldValidate: true,
                    })
                  }
                  className="flex h-full w-12 items-center justify-center text-[#292B26] transition-colors hover:bg-[#EFEAE1]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
              {errors.quantity && (
                <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.quantity.message}</p>
              )}
            </div>
          </div>

          {/* Interactive variant switcher inside booking form */}
          <div>
            <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]">
              Phiên bản màu sắc *
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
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
                      'flex flex-col overflow-hidden border text-left transition-all',
                      active
                        ? 'border-[#405343] bg-[#EFEAE1]/75'
                        : 'border-[#DED8CC] hover:border-[#85847D]'
                    )}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#EFEAE1]">
                      <img
                        src={variant.thumbnail}
                        alt={variant.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full border border-[#292B26]/15"
                        style={{ backgroundColor: variant.color }}
                      />
                      <span className="truncate text-[11px] font-medium text-[#292B26]">
                        {variant.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            {errors.variantId && (
              <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.variantId.message}</p>
            )}
          </div>
        </section>

        {/* Section 2: Customer Information */}
        <section className="space-y-5">
          <div className="border-b border-[#DED8CC] pb-3">
            <h2 className="font-serif text-2xl text-[#292B26]">02. Thông tin người đặt</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-name"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
              >
                Họ và tên *
              </label>
              <input
                id="booking-name"
                type="text"
                placeholder="Nguyễn Minh Anh"
                {...register('customerName')}
                className={cn(
                  'h-12 w-full border bg-transparent px-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                  errors.customerName ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
                )}
              />
              {errors.customerName && (
                <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.customerName.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
              >
                Số điện thoại *
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="0908 612 489"
                {...register('phoneNumber')}
                className={cn(
                  'h-12 w-full border bg-transparent px-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                  errors.phoneNumber ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
                )}
              />
              {errors.phoneNumber && (
                <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.phoneNumber.message}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-email"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
            >
              Email (không bắt buộc)
            </label>
            <input
              id="booking-email"
              type="email"
              placeholder="minhanh@example.com"
              {...register('email')}
              className={cn(
                'h-12 w-full border bg-transparent px-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                errors.email ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
              )}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.email.message}</p>
            )}
          </div>
        </section>

        {/* Section 3: Delivery Details */}
        <section className="space-y-5">
          <div className="border-b border-[#DED8CC] pb-3">
            <h2 className="font-serif text-2xl text-[#292B26]">03. Giao hoa & lời nhắn</h2>
          </div>

          <div>
            <label
              htmlFor="booking-date"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
            >
              Ngày giao hoa mong muốn *
            </label>
            <div className="relative">
              <input
                id="booking-date"
                type="date"
                min={getTodayInputValue()}
                {...register('deliveryDate')}
                className={cn(
                  'h-12 w-full border bg-transparent px-3.5 text-sm text-[#292B26] focus:border-[#405343] focus:outline-none',
                  errors.deliveryDate ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
                )}
              />
            </div>
            {errors.deliveryDate && (
              <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.deliveryDate.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-address"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
            >
              Địa chỉ giao hoa *
            </label>
            <input
              id="booking-address"
              type="text"
              placeholder="Số nhà, tên đường, phường, quận/huyện..."
              {...register('deliveryAddress')}
              className={cn(
                'h-12 w-full border bg-transparent px-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none',
                errors.deliveryAddress ? 'border-[#9C3B3B]' : 'border-[#D4CEC2]'
              )}
            />
            {errors.deliveryAddress && (
              <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.deliveryAddress.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#85847D]"
            >
              Ghi chú / nội dung thiệp chúc mừng
            </label>
            <textarea
              id="booking-notes"
              rows={4}
              placeholder="Khung giờ giao mong muốn, lời chúc viết trên thiệp, hoặc yêu cầu phối thêm loại hoa riêng..."
              {...register('notes')}
              className="w-full resize-none border border-[#D4CEC2] bg-transparent p-3.5 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none"
            />
            {errors.notes && (
              <p className="mt-1.5 text-xs text-[#9C3B3B]">{errors.notes.message}</p>
            )}
          </div>
        </section>

        <button
          id="booking-submit-btn"
          type="submit"
          disabled={isSubmitting}
          className="flex h-14 w-full items-center justify-center gap-2.5 bg-[#405343] text-xs font-medium uppercase tracking-[0.18em] text-[#F8F6F1] transition-colors duration-300 hover:bg-[#314033] disabled:opacity-65"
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

        <p className="text-center text-xs leading-relaxed text-[#85847D]">
          Không yêu cầu thanh toán trực tuyến. Tiệm sẽ gọi xác nhận mẫu hoa và lịch giao hàng
          trước khi thực hiện.
        </p>
      </div>

      {/* Right: Sticky Summary Card */}
      <aside className="lg:col-span-5">
        <div className="sticky top-28 bg-[#EFEAE1]/75 p-6 sm:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#85847D]">
            Mẫu hoa đang chọn
          </p>

          <div className="mt-5 aspect-[3/4] w-full overflow-hidden bg-[#EFEAE1]">
            <motion.img
              key={selectedVariant.thumbnail}
              src={selectedVariant.thumbnail}
              alt={`${selectedProduct.name} — ${selectedVariant.name}`}
              initial={{ opacity: 0.65, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6 space-y-3">
            <h3 className="font-serif text-2xl text-[#292B26]">{selectedProduct.name}</h3>
            <div className="flex items-center gap-2 text-sm text-[#57564F]">
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#292B26]/15"
                style={{ backgroundColor: selectedVariant.color }}
              />
              <span>{selectedVariant.name}</span>
              <span className="text-[#B8B5AD]">·</span>
              <span>{formatPrice(selectedVariant.price)}</span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#85847D]">
              {selectedVariant.description}
            </p>
          </div>

          <div className="mt-6 space-y-2.5 border-y border-[#DED8CC] py-4 text-[13px]">
            <div className="flex items-center justify-between text-[#57564F]">
              <span>Số lượng</span>
              <span className="font-medium text-[#292B26]">{watchedQuantity}</span>
            </div>
            <div className="flex items-center justify-between text-[#57564F]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#405343]" strokeWidth={1.5} />
                Thời gian chuẩn bị
              </span>
              <span className="text-right text-xs text-[#292B26]">
                {selectedProduct.details.leadTime}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#57564F]">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#405343]" strokeWidth={1.5} />
                Khu vực giao
              </span>
              <span className="text-xs text-[#292B26]">TP. Hồ Chí Minh</span>
            </div>
          </div>

          <div className="mt-5 flex items-baseline justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#85847D]">
              Tạm tính tham khảo
            </span>
            <span className="font-serif text-3xl text-[#405343]">
              {formatPrice(estimatedTotal)}
            </span>
          </div>
        </div>
      </aside>
    </form>
  );
}
