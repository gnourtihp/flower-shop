import { assetUrl } from '../utils/format';
import type { FlowerCategory } from '../types/flower';

export const categories: FlowerCategory[] = [
  {
    id: 'birthday',
    slug: 'birthday',
    name: 'Hoa Sinh Nhật',
    englishName: 'Birthday Flowers',
    description: 'Những giỏ hoa và bình hoa tươi tắn, dịu dàng gửi trao lời chúc tuổi mới trọn vẹn.',
    image: assetUrl('/images/birthday-dusty-rose.jpg'),
    featured: true,
  },
  {
    id: 'romantic',
    slug: 'romantic',
    name: 'Hoa Tình Yêu',
    englishName: 'Romantic Flowers',
    description: 'Sắc hồng nhung, mẫu đơn và hương thơm tinh tế dành riêng cho những khoảnh khắc yêu thương.',
    image: assetUrl('/images/rose-classic-red.jpg'),
    featured: true,
  },
  {
    id: 'wedding',
    slug: 'wedding',
    name: 'Hoa Cưới',
    englishName: 'Wedding Flowers',
    description: 'Thiết kế bó hoa cầm tay và hoa trang trí mang vẻ đẹp thanh khiết, bay bổng và vượt thời gian.',
    image: assetUrl('/images/wedding-classic-ivory.jpg'),
    featured: true,
  },
  {
    id: 'opening',
    slug: 'opening',
    name: 'Hoa Khai Trương',
    englishName: 'Grand Opening Flowers',
    description: 'Lẵng hoa dáng đứng kiến trúc tối giản, sang trọng thay lời chúc khởi đầu hưng thịnh.',
    image: assetUrl('/images/opening-warm-amber.jpg'),
    featured: true,
  },
  {
    id: 'seasonal',
    slug: 'seasonal',
    name: 'Hoa Theo Mùa',
    englishName: 'Seasonal Flowers',
    description: 'Những bông hoa đẹp nhất được tuyển chọn mỗi sáng theo nhịp chuyển giao của bốn mùa.',
    image: assetUrl('/images/tulip-blush-cream.jpg'),
    featured: true,
  },
];

export function getCategoryById(id: string): FlowerCategory | undefined {
  return categories.find((cat) => cat.id === id);
}
