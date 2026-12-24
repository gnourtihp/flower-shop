import type { FlowerOccasion, FlowerOccasionId } from '../types/flower';
import { assetUrl } from '../utils/format';

export const occasions: FlowerOccasion[] = [
  {
    id: 'christmas',
    name: 'Giáng sinh',
    description:
      'Những thiết kế hoa tông trầm ấm, đỏ nhung và lá thông bạc mang không khí lễ hội ấm áp.',
    image: assetUrl('/images/occasions/christmas.jpg'),
    featured: true,
    productIds: ['prod-rose-classic', 'prod-seasonal-vessel', 'prod-opening-prosperity'],
  },
  {
    id: 'graduation',
    name: 'Tốt nghiệp',
    description:
      'Bó tulip rạng rỡ và giỏ hoa tươi sáng gửi lời chúc mừng chặng đường mới.',
    image: assetUrl('/images/occasions/graduation.png'),
    featured: true,
    productIds: ['prod-tulip-dutch', 'prod-birthday-meadow', 'prod-peony-royal'],
  },
  {
    id: 'valentine',
    name: 'Ngày tình yêu',
    description:
      'Hồng vườn cổ điển và mẫu đơn cao cấp thay lời tỏ bày sâu lắng và tinh tế.',
    image: assetUrl('/images/occasions/valentine.jpg'),
    featured: true,
    productIds: ['prod-rose-classic', 'prod-peony-royal', 'prod-tulip-dutch'],
  },
  {
    id: 'birthday',
    name: 'Sinh nhật',
    description:
      'Giỏ hoa và bình hoa dịu dàng gửi trao lời chúc tuổi mới bình an, rạng ngời.',
    image: assetUrl('/images/occasions/birthday.jpg'),
    featured: true,
    productIds: [
      'prod-birthday-meadow',
      'prod-hydrangea-cloud',
      'prod-tulip-dutch',
      'prod-peony-royal',
    ],
  },
  {
    id: 'opening',
    name: 'Khai trương',
    description:
      'Lẵng hoa kiến trúc tối giản và bình hoa nghệ thuật chúc khởi đầu hưng thịnh.',
    image: assetUrl('/images/occasions/opening.png'),
    featured: true,
    productIds: ['prod-opening-prosperity', 'prod-seasonal-vessel', 'prod-peony-royal'],
  },
  {
    id: 'wedding',
    name: 'Ngày cưới',
    description:
      'Bó hoa cầm tay thanh khiết và thiết kế trang nhã cho ngày chung đôi đáng nhớ.',
    image: assetUrl('/images/occasions/wedding.jpg'),
    featured: true,
    productIds: ['prod-wedding-ivory', 'prod-rose-classic', 'prod-peony-royal'],
  },
  {
    id: 'housewarming',
    name: 'Tân gia',
    description:
      'Bình hoa gốm thủ công và cẩm tú cầu dịu mắt tạo điểm nhấn an yên cho tổ ấm mới.',
    image: assetUrl('/images/occasions/housewarming.jpg'),
    featured: true,
    productIds: ['prod-hydrangea-cloud', 'prod-seasonal-vessel', 'prod-opening-prosperity'],
  },
  {
    id: 'gratitude',
    name: 'Tri ân & Cảm ơn',
    description:
      'Những thiết kế thanh lịch gửi gắm sự trân trọng tới người thân, bạn bè và đối tác.',
    image: assetUrl('/images/occasions/gratitude.jpg'),
    featured: true,
    productIds: ['prod-peony-royal', 'prod-birthday-meadow', 'prod-hydrangea-cloud'],
  },
  {
    id: 'anniversary',
    name: 'Kỷ niệm',
    description:
      'Sắc hoa nồng nàn ghi dấu những cột mốc tình cảm và hành trình đồng hành bền lâu.',
    image: assetUrl('/images/occasions/anniversary.jpg'),
    featured: true,
    productIds: [
      'prod-rose-classic',
      'prod-peony-royal',
      'prod-tulip-dutch',
      'prod-wedding-ivory',
    ],
  },
  {
    id: 'womens-day',
    name: 'Ngày Phụ nữ',
    description:
      'Thiết kế hoa dịu dàng và tinh tế dành tặng phái đẹp dịp 8/3, 20/10.',
    image: assetUrl('/images/occasions/womens-day.jpg'),
    featured: true,
    productIds: [
      'prod-peony-royal',
      'prod-rose-classic',
      'prod-tulip-dutch',
      'prod-hydrangea-cloud',
    ],
  },
  {
    id: 'teachers-day',
    name: 'Nhà giáo 20/11',
    description:
      'Những bó hoa trang nhã và bình gốm mộc mạc gửi lời tri ân sâu sắc tới thầy cô.',
    image: assetUrl('/images/occasions/teachers-day.jpg'),
    featured: true,
    productIds: ['prod-birthday-meadow', 'prod-seasonal-vessel', 'prod-peony-royal'],
  },
  {
    id: 'tet',
    name: 'Tết Nguyên Đán',
    description:
      'Sắc hoa ấm áp và trang trọng mang hơi thở mùa xuân, chúc năm mới an khang.',
    image: assetUrl('/images/occasions/tet.jpg'),
    featured: true,
    productIds: ['prod-opening-prosperity', 'prod-seasonal-vessel', 'prod-rose-classic'],
  },
];

export function getOccasionById(id: string): FlowerOccasion | undefined {
  return occasions.find((item) => item.id === (id as FlowerOccasionId));
}
