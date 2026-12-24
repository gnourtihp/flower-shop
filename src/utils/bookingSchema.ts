import { z } from 'zod';

export const customerContactFields = {
  customerName: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).'),
  phoneNumber: z
    .string()
    .trim()
    .regex(
      /^(0|\+84)[0-9\s.-]{8,13}$/,
      'Vui lòng nhập số điện thoại hợp lệ (ví dụ: 0908 612 489).'
    ),
  email: z
    .string()
    .trim()
    .email('Địa chỉ email chưa đúng định dạng.')
    .optional()
    .or(z.literal('')),
  deliveryDate: z.string().min(1, 'Vui lòng chọn ngày giao hoa mong muốn.'),
  deliveryAddress: z
    .string()
    .trim()
    .min(6, 'Vui lòng nhập địa chỉ giao hoa đầy đủ.'),
};
