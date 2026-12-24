import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MapPin,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { flowerService } from '../../services/flowerService';
import type {
  CustomBookingSubmissionResult,
  CustomReferenceImage,
} from '../../types/flower';
import { customerContactFields } from '../../utils/bookingSchema';
import { cn, formatDateVi, getTodayInputValue } from '../../utils/format';

const MAX_REFERENCE_IMAGES = 3;
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

const OCCASION_OPTIONS = [
  'Sinh nhật',
  'Kỷ niệm / Tình yêu',
  'Khai trương',
  'Ngày cưới / Hoa cầm tay',
  'Tặng đối tác / Sự kiện',
  'Khác',
];

const COLOR_TONE_SUGGESTIONS = [
  'Theo ảnh mẫu',
  'Đỏ nhung & trầm ấm',
  'Hồng phấn pastel',
  'Trắng kem tinh khôi',
  'Vàng nắng rạng rỡ',
  'Tím oải hương',
];

const BUDGET_OPTIONS = [
  'Dưới 500.000đ',
  '500.000đ – 1.000.000đ',
  '1.000.000đ – 2.000.000đ',
  '2.000.000đ – 3.500.000đ',
  'Trên 3.500.000đ',
  'Tư vấn & báo giá theo mẫu ảnh',
];

const customBookingSchema = z
  .object({
    ...customerContactFields,
    occasion: z.string().min(1, 'Vui lòng chọn dịp tặng hoa.'),
    colorTone: z.string().trim().min(1, 'Vui lòng nhập hoặc chọn tone màu.'),
    budgetRange: z.string().min(1, 'Vui lòng chọn mức ngân sách dự kiến.'),
    designDescription: z
      .string()
      .trim()
      .max(1000, 'Mô tả tối đa 1000 ký tự.'),
    notes: z.string().max(600, 'Ghi chú tối đa 600 ký tự.').optional(),
  });

type CustomBookingFormValues = z.infer<typeof customBookingSchema>;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.readAsDataURL(file);
  });
}

export function BookingForm() {
  const [referenceImages, setReferenceImages] = useState<CustomReferenceImage[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [submission, setSubmission] =
    useState<CustomBookingSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CustomBookingFormValues>({
    resolver: zodResolver(customBookingSchema),
    defaultValues: {
      customerName: '',
      phoneNumber: '',
      email: '',
      occasion: OCCASION_OPTIONS[0],
      colorTone: COLOR_TONE_SUGGESTIONS[0],
      budgetRange: BUDGET_OPTIONS[1],
      designDescription: '',
      deliveryDate: getTodayInputValue(),
      deliveryAddress: '',
      notes: '',
    },
  });

  const watchedOccasion = useWatch({ control, name: 'occasion' }) ?? OCCASION_OPTIONS[0];
  const watchedColorTone = useWatch({ control, name: 'colorTone' }) ?? '';
  const watchedBudgetRange =
    useWatch({ control, name: 'budgetRange' }) ?? BUDGET_OPTIONS[1];
  const watchedDeliveryDate =
    useWatch({ control, name: 'deliveryDate' }) ?? getTodayInputValue();

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError(null);

    const remainingSlots = MAX_REFERENCE_IMAGES - referenceImages.length;
    if (remainingSlots <= 0) {
      setUploadError(`Bạn chỉ có thể tải lên tối đa ${MAX_REFERENCE_IMAGES} ảnh mẫu.`);
      return;
    }

    const incoming = Array.from(fileList).slice(0, remainingSlots);
    const rejected: string[] = [];
    const added: CustomReferenceImage[] = [];

    for (const file of incoming) {
      if (!file.type.startsWith('image/')) {
        rejected.push(`${file.name} không phải định dạng ảnh.`);
        continue;
      }
      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        rejected.push(`${file.name} vượt quá dung lượng 5MB.`);
        continue;
      }
      try {
        const dataUrl = await readFileAsDataUrl(file);
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          dataUrl,
        });
      } catch {
        rejected.push(`Không thể đọc ảnh ${file.name}.`);
      }
    }

    if (fileList.length > remainingSlots) {
      rejected.push(`Đã giới hạn tối đa ${MAX_REFERENCE_IMAGES} ảnh mẫu.`);
    }

    if (added.length > 0) {
      setReferenceImages((prev) => [...prev, ...added]);
      clearErrors('designDescription');
    }
    if (rejected.length > 0) {
      setUploadError(rejected.join(' '));
    }
  };

  const handleRemoveImage = (id: string) => {
    setReferenceImages((prev) => prev.filter((img) => img.id !== id));
    setUploadError(null);
  };

  const onSubmit = async (values: CustomBookingFormValues) => {
    if (referenceImages.length === 0 && values.designDescription.trim().length < 10) {
      setError('designDescription', {
        type: 'manual',
        message:
          'Vui lòng tải lên ít nhất 1 ảnh mẫu hoặc mô tả chi tiết mẫu hoa mong muốn (tối thiểu 10 ký tự).',
      });
      return;
    }

    const result = await flowerService.submitCustomBookingRequest({
      customerName: values.customerName,
      phoneNumber: values.phoneNumber,
      email: values.email || undefined,
      occasion: values.occasion,
      colorTone: values.colorTone,
      budgetRange: values.budgetRange,
      designDescription: values.designDescription.trim(),
      referenceImages,
      deliveryDate: values.deliveryDate,
      deliveryAddress: values.deliveryAddress,
      notes: values.notes?.trim() || undefined,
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
            Đã tiếp nhận yêu cầu thiết kế riêng
          </p>
          <h2 className="mt-2 text-2xl font-bold text-black sm:text-3xl">
            Cảm ơn bạn, {submission.payload.customerName}
          </h2>
          <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#555555]">
            Đội ngũ florist của Mộc Hoa Atelier sẽ xem mẫu tham khảo và liên hệ qua số{' '}
            <strong className="font-semibold text-black">
              {submission.payload.phoneNumber}
            </strong>{' '}
            trong vòng 30 phút để tư vấn loại hoa phù hợp và báo giá chi tiết.
          </p>
          <div className="mt-5 border border-black bg-white px-5 py-2 text-xs font-medium tracking-[0.08em] text-black">
            MÃ YÊU CẦU: <strong className="font-bold">{submission.bookingCode}</strong>
          </div>
        </div>

        <div className="mt-8 space-y-6 border-t border-[#DCDCDC] pt-7">
          {submission.payload.referenceImages.length > 0 && (
            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#666666]">
                Hình mẫu khách đã gửi ({submission.payload.referenceImages.length})
              </p>
              <div className="grid grid-cols-3 gap-3">
                {submission.payload.referenceImages.map((img) => (
                  <div
                    key={img.id}
                    className="aspect-[3/4] overflow-hidden border border-[#DCDCDC] bg-white"
                  >
                    <img
                      src={img.dataUrl}
                      alt={img.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 border-y border-[#DCDCDC] py-4 text-xs sm:grid-cols-3 sm:text-sm">
            <div>
              <p className="text-[#666666]">Dịp tặng</p>
              <p className="mt-0.5 font-semibold text-black">
                {submission.payload.occasion}
              </p>
            </div>
            <div>
              <p className="text-[#666666]">Tone màu mong muốn</p>
              <p className="mt-0.5 font-semibold text-black">
                {submission.payload.colorTone}
              </p>
            </div>
            <div>
              <p className="text-[#666666]">Ngân sách dự kiến</p>
              <p className="mt-0.5 font-semibold text-black">
                {submission.payload.budgetRange}
              </p>
            </div>
            <div>
              <p className="text-[#666666]">Ngày giao dự kiến</p>
              <p className="mt-0.5 font-semibold text-black">
                {formatDateVi(submission.payload.deliveryDate)}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-[#666666]">Địa chỉ giao hoa</p>
              <p className="mt-0.5 font-semibold text-black">
                {submission.payload.deliveryAddress}
              </p>
            </div>
            {submission.payload.designDescription && (
              <div className="sm:col-span-3">
                <p className="text-[#666666]">Mô tả mẫu hoa mong muốn</p>
                <p className="mt-0.5 whitespace-pre-line text-[#1B1B1B]">
                  {submission.payload.designDescription}
                </p>
              </div>
            )}
            {submission.payload.notes && (
              <div className="sm:col-span-3">
                <p className="text-[#666666]">Ghi chú thêm</p>
                <p className="mt-0.5 text-[#444444]">{submission.payload.notes}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => {
              setSubmission(null);
              setReferenceImages([]);
              setUploadError(null);
              reset({
                customerName: '',
                phoneNumber: '',
                email: '',
                occasion: OCCASION_OPTIONS[0],
                colorTone: COLOR_TONE_SUGGESTIONS[0],
                budgetRange: BUDGET_OPTIONS[1],
                designDescription: '',
                deliveryDate: getTodayInputValue(),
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
            Xem bộ sưu tập có sẵn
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
        {/* Section 1: Reference Images & Design Preferences */}
        <section className="space-y-5">
          <h2 className="border-b border-black pb-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-black">
            1. Hình ảnh & mô tả mẫu hoa mong muốn
          </h2>

          {/* Image Upload Zone */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="custom-reference-upload"
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Hình mẫu hoa của bạn (tối đa {MAX_REFERENCE_IMAGES} ảnh)
              </label>
              <span className="text-[11px] text-[#757575]">
                {referenceImages.length}/{MAX_REFERENCE_IMAGES} ảnh
              </span>
            </div>

            <label
              htmlFor="custom-reference-upload"
              onDragOver={(e) => {
                e.preventDefault();
                if (referenceImages.length < MAX_REFERENCE_IMAGES) {
                  setIsDraggingOver(true);
                }
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingOver(false);
                void processFiles(e.dataTransfer.files);
              }}
              className={cn(
                'block border border-dashed p-6 text-center transition-colors',
                referenceImages.length >= MAX_REFERENCE_IMAGES
                  ? 'cursor-not-allowed border-[#DCDCDC] bg-[#F4F4F4] opacity-65'
                  : isDraggingOver
                    ? 'cursor-pointer border-black bg-[#F0F0F0]'
                    : 'cursor-pointer border-[#BDBDBD] bg-[#FAFAFA] hover:border-black'
              )}
            >
              <input
                id="custom-reference-upload"
                type="file"
                accept="image/*"
                multiple
                disabled={referenceImages.length >= MAX_REFERENCE_IMAGES}
                onChange={(e) => {
                  void processFiles(e.target.files);
                  e.target.value = '';
                }}
                className="sr-only"
              />

              <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#DCDCDC] bg-white text-black">
                <Upload className="h-5 w-5" strokeWidth={1.6} />
              </div>

              <p className="mt-3 text-[13px] font-medium text-black">
                {referenceImages.length >= MAX_REFERENCE_IMAGES
                  ? `Đã đạt giới hạn ${MAX_REFERENCE_IMAGES} ảnh mẫu`
                  : 'Nhấn vào bất kỳ đâu hoặc kéo thả ảnh mẫu hoa vào đây'}
              </p>
              <p className="mt-1 text-[11px] text-[#757575]">
                Hỗ trợ JPG, PNG, WEBP · Tối đa 5MB mỗi ảnh
              </p>

              
            </label>

            {uploadError && (
              <p className="mt-2 text-xs text-[#B3261E]">{uploadError}</p>
            )}

            {referenceImages.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {referenceImages.map((img) => (
                  <div
                    key={img.id}
                    className="group relative overflow-hidden border border-[#E0E0E0] bg-[#F4F4F4]"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <img
                        src={img.dataUrl}
                        alt={img.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(img.id)}
                      aria-label={`Xóa ảnh ${img.name}`}
                      className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center bg-black/80 text-white transition-colors hover:bg-black"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                    <p className="truncate bg-white px-2 py-1 text-[10px] text-[#555555]">
                      {img.name}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Occasion & Budget */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="custom-occasion"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Dịp tặng hoa *
              </label>
              <select
                id="custom-occasion"
                {...register('occasion')}
                className="h-11 w-full border border-[#C4C4C4] bg-white px-3 text-sm text-black focus:border-black focus:outline-none"
              >
                {OCCASION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="custom-budget"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
              >
                Ngân sách dự kiến *
              </label>
              <select
                id="custom-budget"
                {...register('budgetRange')}
                className="h-11 w-full border border-[#C4C4C4] bg-white px-3 text-sm text-black focus:border-black focus:outline-none"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Color Tone */}
          <div>
            <label
              htmlFor="custom-color-tone"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Tone màu chủ đạo mong muốn *
            </label>
            <input
              id="custom-color-tone"
              type="text"
              placeholder="Ví dụ: Trắng kem phối xanh lá bạc, hoặc làm giống màu ảnh mẫu..."
              {...register('colorTone')}
              className={cn(
                'h-11 w-full border bg-white px-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                errors.colorTone ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
              )}
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {COLOR_TONE_SUGGESTIONS.map((tone) => {
                const active = watchedColorTone === tone;
                return (
                  <button
                    key={tone}
                    type="button"
                    onClick={() =>
                      setValue('colorTone', tone, { shouldValidate: true })
                    }
                    className={cn(
                      'border px-2.5 py-1 text-[11px] transition-colors',
                      active
                        ? 'border-black bg-black text-white'
                        : 'border-[#DCDCDC] bg-white text-[#444444] hover:border-black'
                    )}
                  >
                    {tone}
                  </button>
                );
              })}
            </div>
            {errors.colorTone && (
              <p className="mt-1 text-xs text-[#B3261E]">{errors.colorTone.message}</p>
            )}
          </div>

          {/* Design Description */}
          <div>
            <label
              htmlFor="custom-design-description"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Mô tả chi tiết mẫu hoa bạn muốn shop thực hiện{' '}
              {referenceImages.length === 0 ? '*' : '(tùy chọn)'}
            </label>
            <textarea
              id="custom-design-description"
              rows={4}
              placeholder="Mô tả kiểu dáng (bó tay, bình gốm, giỏ mây), loại hoa yêu thích, kích thước mong muốn hoặc những điểm cần điều chỉnh so với ảnh mẫu..."
              {...register('designDescription')}
              className={cn(
                'w-full resize-none border bg-white p-3 text-sm text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none',
                errors.designDescription ? 'border-[#B3261E]' : 'border-[#C4C4C4]'
              )}
            />
            {errors.designDescription && (
              <p className="mt-1 text-xs text-[#B3261E]">
                {errors.designDescription.message}
              </p>
            )}
          </div>
        </section>

        {/* Section 2: Customer Info */}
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
                <p className="mt-1 text-xs text-[#B3261E]">
                  {errors.customerName.message}
                </p>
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
                <p className="mt-1 text-xs text-[#B3261E]">
                  {errors.phoneNumber.message}
                </p>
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

        {/* Section 3: Delivery & Card Note */}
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
              <p className="mt-1 text-xs text-[#B3261E]">
                {errors.deliveryDate.message}
              </p>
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
              <p className="mt-1 text-xs text-[#B3261E]">
                {errors.deliveryAddress.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]"
            >
              Nội dung thiệp & ghi chú giờ giao
            </label>
            <textarea
              id="booking-notes"
              rows={3}
              placeholder="Khung giờ giao mong muốn, lời chúc viết trên thiệp..."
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
              Đang gửi yêu cầu mẫu riêng...
            </>
          ) : (
            'Gửi yêu cầu làm theo mẫu'
          )}
        </button>

        <p className="text-center text-xs text-[#666666]">
          Không yêu cầu thanh toán trước. Tiệm sẽ xem ảnh mẫu và liên hệ báo giá trong 30 phút.
        </p>
      </div>

      {/* Right: Sticky Summary */}
      <aside className="lg:col-span-5">
        <div className="sticky top-20 border border-[#E0E0E0] bg-[#F4F4F4] p-5 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#666666]">
            Tóm tắt yêu cầu thiết kế
          </p>

          <div className="mt-4 border-b border-[#DCDCDC] pb-5">
            {referenceImages.length > 0 ? (
              <div className="grid grid-cols-3 gap-2.5">
                {referenceImages.map((img) => (
                  <div
                    key={img.id}
                    className="aspect-[3/4] overflow-hidden border border-[#DCDCDC] bg-white"
                  >
                    <img
                      src={img.dataUrl}
                      alt={img.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center border border-dashed border-[#CCCCCC] bg-white px-4 py-8 text-center">
                <Sparkles className="h-5 w-5 text-[#666666]" strokeWidth={1.5} />
                <p className="mt-2.5 text-xs font-medium text-black">
                  Chưa tải lên ảnh mẫu
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#666666]">
                  Tải lên hình bó hoa, giỏ hoa hoặc bình hoa bạn thích để tiệm thiết kế sát nhất với
                  mong muốn.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2.5 border-b border-[#DCDCDC] py-4 text-[13px]">
            <div className="flex items-center justify-between gap-4 text-[#555555]">
              <span>Dịp tặng</span>
              <span className="font-semibold text-black">{watchedOccasion}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-[#555555]">
              <span>Tone màu</span>
              <span className="truncate font-semibold text-black">
                {watchedColorTone || 'Chưa chọn'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 text-[#555555]">
              <span>Ngân sách dự kiến</span>
              <span className="font-semibold text-black">{watchedBudgetRange}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-[#555555]">
              <span className="flex shrink-0 items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-black" strokeWidth={1.6} />
                Ngày giao
              </span>
              <span className="font-semibold text-black">
                {formatDateVi(watchedDeliveryDate)}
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

          <div className="mt-4 space-y-1.5 text-[12px] text-[#555555]">
            <p className="font-semibold text-black">Cam kết từ Mộc Hoa Atelier</p>
            <p>• Tư vấn loại hoa tương đồng theo mùa & báo giá rõ ràng trước khi làm.</p>
            <p>• Gửi ảnh thành phẩm thực tế để bạn duyệt trước khi giao.</p>
          </div>
        </div>
      </aside>
    </form>
  );
}
