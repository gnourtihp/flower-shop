import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, Minus, Plus, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { flowerService } from '../../services/flowerService';
import type { BookingSubmissionResult, FlowerProduct } from '../../types/flower';
import { customerContactFields } from '../../utils/bookingSchema';
import { cn, formatDateVi, formatPrice, getTodayInputValue } from '../../utils/format';

const detailBookingSchema = z
  .object({
    ...customerContactFields,
    variantId: z.string().min(1, 'Vui lòng chọn phiên bản màu sắc.'),
    quantity: z
      .number({ error: 'Số lượng không hợp lệ.' })
      .int('Số lượng phải là số nguyên.')
      .min(1, 'Số lượng tối thiểu là 1.')
      .max(50, 'Vui lòng liên hệ trực tiếp nếu cần đặt trên 50 sản phẩm.'),
    customizeDesign: z.boolean(),
    notes: z.string().max(800, 'Mô tả tối đa 800 ký tự.').optional(),
  })
  .superRefine((data, ctx) => {
    if (data.customizeDesign && (!data.notes || data.notes.trim().length < 6)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['notes'],
        message: 'Vui lòng nhập mô tả phần bạn muốn tùy chỉnh lại (tối thiểu 6 ký tự).',
      });
    }
  });

type DetailBookingFormValues = z.infer<typeof detailBookingSchema>;

interface DetailBookingModalProps {
  open: boolean;
  product: FlowerProduct;
  initialVariantId: string;
  onClose: () => void;
}

interface DetailBookingModalContentProps {
  product: FlowerProduct;
  initialVariantId: string;
  onClose: () => void;
}

function DetailBookingModalContent({
  product,
  initialVariantId,
  onClose,
}: DetailBookingModalContentProps) {
  const [submission, setSubmission] = useState<BookingSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DetailBookingFormValues>({
    resolver: zodResolver(detailBookingSchema),
    defaultValues: {
      customerName: '',
      phoneNumber: '',
      email: '',
      variantId: initialVariantId,
      quantity: 1,
      deliveryDate: getTodayInputValue(),
      deliveryAddress: '',
      customizeDesign: false,
      notes: '',
    },
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const watchedVariantId = useWatch({ control, name: 'variantId' }) ?? initialVariantId;
  const watchedQuantity = useWatch({ control, name: 'quantity' }) ?? 1;
  const watchedCustomize = useWatch({ control, name: 'customizeDesign' }) ?? false;

  const activeVariant =
    product.variants.find((v) => v.id === watchedVariantId) ?? product.variants[0];
  const estimatedTotal = activeVariant.price * watchedQuantity;

  const onSubmit = async (values: DetailBookingFormValues) => {
    const result = await flowerService.submitBookingRequest({
      customerName: values.customerName,
      phoneNumber: values.phoneNumber,
      email: values.email || undefined,
      productId: product.id,
      variantId: values.variantId,
      quantity: values.quantity,
      deliveryDate: values.deliveryDate,
      deliveryAddress: values.deliveryAddress,
      customizeDesign: values.customizeDesign,
      notes: values.notes?.trim() || undefined,
    });
    setSubmission(result);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-booking-modal-title"
      className="fixed inset-0 z-[95] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden border border-[#E0E0E0] bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E0E0E0] px-5 py-3.5 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#757575]">
              Đặt hoa trực tiếp
            </p>
            <h2
              id="detail-booking-modal-title"
              className="text-[15px] font-bold text-black sm:text-[16px]"
            >
              {submission ? 'Yêu cầu đã được ghi nhận' : product.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Đóng biểu mẫu đặt hoa"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center text-[#666666] transition-colors hover:text-black"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {submission ? (
          <div className="overflow-y-auto px-5 py-6 sm:px-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-11 w-11 items-center justify-center bg-black text-white">
                <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-black">
                Cảm ơn bạn, {submission.payload.customerName}
              </h3>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[#555555]">
                Tiệm sẽ liên hệ qua số{' '}
                <strong className="font-semibold text-black">
                  {submission.payload.phoneNumber}
                </strong>{' '}
                trong 30 phút để xác nhận đơn hoa và lịch giao.
              </p>
              <div className="mt-4 border border-black bg-[#F7F7F7] px-4 py-1.5 text-xs font-medium tracking-[0.08em] text-black">
                MÃ YÊU CẦU:{' '}
                <strong className="font-bold">{submission.bookingCode}</strong>
              </div>
            </div>

            <div className="mt-6 flex gap-4 border-y border-[#E0E0E0] py-4">
              <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden bg-[#F4F4F4]">
                <img
                  src={activeVariant.thumbnail}
                  alt={`${product.name} — ${activeVariant.name}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5 text-[13px]">
                <p className="font-bold text-black">{product.name}</p>
                <p className="flex items-center gap-2 text-xs text-[#444444]">
                  <span
                    className="inline-block h-3 w-3 border border-black/15"
                    style={{ backgroundColor: activeVariant.color }}
                  />
                  <span>
                    {activeVariant.name} · SL: {submission.payload.quantity}
                  </span>
                </p>
                <p className="text-xs text-[#444444]">
                  Hình thức:{' '}
                  <strong className="font-medium text-black">
                    {submission.payload.customizeDesign
                      ? 'Tùy chỉnh lại theo yêu cầu'
                      : 'Giữ nguyên theo mẫu'}
                  </strong>
                </p>
                <p className="text-xs text-[#444444]">
                  Ngày giao: {formatDateVi(submission.payload.deliveryDate)} ·{' '}
                  {submission.payload.deliveryAddress}
                </p>
                {submission.payload.notes && (
                  <p className="text-xs text-[#555555]">
                    Mô tả: {submission.payload.notes}
                  </p>
                )}
                <p className="tabular-price pt-1 text-base font-bold text-black">
                  Ước tính: {formatPrice(estimatedTotal)}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="h-10 bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#333333]"
              >
                Đóng
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="space-y-5 overflow-y-auto px-5 py-4 sm:px-6">
              {/* Product Visual Preview + Quantity */}
              <div className="flex gap-4 border border-[#E0E0E0] bg-[#FAFAFA] p-3.5">
                <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden bg-[#F4F4F4]">
                  <img
                    src={activeVariant.thumbnail}
                    alt={`${product.name} — ${activeVariant.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[14px] font-bold text-black">{product.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#555555]">
                      <span
                        className="inline-block h-2.5 w-2.5 border border-black/15"
                        style={{ backgroundColor: activeVariant.color }}
                      />
                      <span>{activeVariant.name}</span>
                    </p>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-price text-[15px] font-bold text-black">
                      {formatPrice(activeVariant.price)}
                    </span>

                    <div className="flex h-8 items-center border border-[#CCCCCC] bg-white">
                      <button
                        type="button"
                        aria-label="Giảm số lượng"
                        onClick={() =>
                          setValue('quantity', Math.max(1, watchedQuantity - 1), {
                            shouldValidate: true,
                          })
                        }
                        className="flex h-full w-8 items-center justify-center text-black hover:bg-[#F4F4F4]"
                      >
                        <Minus className="h-3 w-3" strokeWidth={1.75} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        aria-label="Số lượng"
                        {...register('quantity', { valueAsNumber: true })}
                        className="tabular-price h-full w-10 bg-transparent text-center text-xs font-semibold text-black focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label="Tăng số lượng"
                        onClick={() =>
                          setValue('quantity', Math.min(50, watchedQuantity + 1), {
                            shouldValidate: true,
                          })
                        }
                        className="flex h-full w-8 items-center justify-center text-black hover:bg-[#F4F4F4]"
                      >
                        <Plus className="h-3 w-3" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Variant Switcher */}
              {product.variants.length > 1 && (
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]">
                    Phiên bản màu sắc
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => {
                      const active = variant.id === activeVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() =>
                            setValue('variantId', variant.id, {
                              shouldValidate: true,
                            })
                          }
                          className={cn(
                            'inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors',
                            active
                              ? 'border-black bg-black text-white'
                              : 'border-[#DCDCDC] bg-white text-[#1B1B1B] hover:border-black'
                          )}
                        >
                          <span
                            className="h-3 w-3 border border-black/15"
                            style={{ backgroundColor: variant.color }}
                          />
                          <span>{variant.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Customization Option + Description */}
              <div className="space-y-3 border-y border-[#EEEEEE] py-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal
                    className="h-3.5 w-3.5 text-black"
                    strokeWidth={1.75}
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#444444]">
                    Lựa chọn thiết kế
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setValue('customizeDesign', false, {
                        shouldValidate: true,
                      })
                    }
                    className={cn(
                      'border p-3 text-left transition-colors',
                      !watchedCustomize
                        ? 'border-black bg-[#F4F4F4]'
                        : 'border-[#E0E0E0] bg-white hover:border-[#8C8C8C]'
                    )}
                  >
                    <p className="text-xs font-bold text-black">Giữ nguyên theo mẫu</p>
                    <p className="mt-0.5 text-[11px] text-[#666666]">
                      Thực hiện đúng phom dáng và màu sắc tiêu chuẩn
                    </p>
                  </button>

                  <button
                    id="detail-customize-toggle-btn"
                    type="button"
                    onClick={() =>
                      setValue('customizeDesign', true, {
                        shouldValidate: true,
                      })
                    }
                    className={cn(
                      'border p-3 text-left transition-colors',
                      watchedCustomize
                        ? 'border-black bg-[#F4F4F4]'
                        : 'border-[#E0E0E0] bg-white hover:border-[#8C8C8C]'
                    )}
                  >
                    <p className="text-xs font-bold text-black">Tùy chỉnh lại mẫu</p>
                    <p className="mt-0.5 text-[11px] text-[#666666]">
                      Điều chỉnh màu giấy gói, số cành, loại hoa phụ...
                    </p>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="detail-booking-notes"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                  >
                    {watchedCustomize
                      ? 'Mô tả chi tiết phần muốn tùy chỉnh lại *'
                      : 'Ô mô tả / Ghi chú thêm (không bắt buộc)'}
                  </label>
                  <textarea
                    id="detail-booking-notes"
                    rows={3}
                    placeholder={
                      watchedCustomize
                        ? 'Ví dụ: Đổi giấy gói sang màu đen, tăng thêm 5 cành hồng kem, viết thiệp chúc mừng...'
                        : 'Khung giờ giao mong muốn, lời chúc viết trên thiệp hoặc lưu ý thêm...'
                    }
                    {...register('notes')}
                    className={cn(
                      'w-full resize-none border bg-white p-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                      errors.notes ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                    )}
                  />
                  {errors.notes && (
                    <p className="mt-1 text-xs text-[#B3261E]">{errors.notes.message}</p>
                  )}
                </div>
              </div>

              {/* Customer & Delivery Fields */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-customer-name"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                  >
                    Họ và tên *
                  </label>
                  <input
                    id="modal-customer-name"
                    type="text"
                    placeholder="Nguyễn Minh Anh"
                    {...register('customerName')}
                    className={cn(
                      'h-10 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                      errors.customerName ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                    )}
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-[#B3261E]">
                      {errors.customerName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                  >
                    Số điện thoại *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    placeholder="0908 612 489"
                    {...register('phoneNumber')}
                    className={cn(
                      'h-10 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                      errors.phoneNumber ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                    )}
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-xs text-[#B3261E]">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-delivery-date"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                  >
                    Ngày giao hoa *
                  </label>
                  <input
                    id="modal-delivery-date"
                    type="date"
                    min={getTodayInputValue()}
                    {...register('deliveryDate')}
                    className={cn(
                      'h-10 w-full border bg-white px-3 text-sm text-black focus:border-black focus:outline-none',
                      errors.deliveryDate ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                    )}
                  />
                  {errors.deliveryDate && (
                    <p className="mt-1 text-xs text-[#B3261E]">
                      {errors.deliveryDate.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                  >
                    Email (không bắt buộc)
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    placeholder="minhanh@example.com"
                    {...register('email')}
                    className={cn(
                      'h-10 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                      errors.email ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#B3261E]">{errors.email.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="modal-address"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
                  >
                    Địa chỉ giao hoa *
                  </label>
                  <input
                    id="modal-address"
                    type="text"
                    placeholder="Số nhà, tên đường, phường, quận/huyện..."
                    {...register('deliveryAddress')}
                    className={cn(
                      'h-10 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                      errors.deliveryAddress ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
                    )}
                  />
                  {errors.deliveryAddress && (
                    <p className="mt-1 text-xs text-[#B3261E]">
                      {errors.deliveryAddress.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E0E0] bg-[#FAFAFA] px-5 py-3.5 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#757575]">
                  Tạm tính
                </p>
                <p className="tabular-price text-lg font-bold text-black">
                  {formatPrice(estimatedTotal)}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 border border-[#D4D4D4] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B1B1B] transition-colors hover:border-black"
                >
                  Hủy
                </button>
                <button
                  id="detail-modal-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-10 items-center justify-center gap-2 bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#333333] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Đang gửi...
                    </>
                  ) : (
                    'Xác nhận đặt hoa'
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

export function DetailBookingModal({
  open,
  product,
  initialVariantId,
  onClose,
}: DetailBookingModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <DetailBookingModalContent
          key={`${product.id}-${initialVariantId}`}
          product={product}
          initialVariantId={initialVariantId}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
