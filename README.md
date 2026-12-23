# Mộc Hoa Atelier — Website Trưng Bày & Đặt Hoa Nghệ Thuật

Website giới thiệu tiệm hoa nghệ thuật theo phong cách **Modern Luxury Floral Boutique**, được xây dựng bằng **React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + React Hook Form + Zod**.

## Tính năng chính

- **Trang chủ (`/`)**: Hero biên tập toàn màn hình, bộ sưu tập nổi bật bố cục bất đối xứng, sản phẩm nổi bật hỗ trợ xem trước biến thể màu sắc ngay trên thẻ, câu chuyện thương hiệu và banner CTA.
- **Bộ sưu tập (`/collections`)**: Danh mục 8 mẫu hoa với 26 phiên bản màu sắc riêng biệt; hỗ trợ lọc theo danh mục, tìm kiếm theo tên/từ khóa, sắp xếp, trạng thái rỗng và chọn nhanh biến thể ngay trên card mà không chuyển trang.
- **Chi tiết mẫu hoa (`/flowers/:slug`)**: Bộ sưu tập ảnh tương tác (thumbnail, zoom theo con trỏ chuột, xem toàn màn hình lightbox), chọn biến thể đồng bộ ảnh/giá/mô tả/URL query, accordion thông tin chi tiết và gợi ý sản phẩm liên quan.
- **Về chúng tôi (`/about`)**: Câu chuyện thương hiệu, hình ảnh showroom và bốn giá trị sáng tạo cốt lõi.
- **Liên hệ (`/contact`)**: Thông tin showroom, biểu mẫu gửi lời nhắn có validation và mục câu hỏi thường gặp (FAQ).
- **Yêu cầu đặt hoa (`/booking`)**: Tự động điền sẵn mẫu hoa và phiên bản từ trang chi tiết, cho phép đổi biến thể trực tiếp, xác thực dữ liệu bằng Zod với thông báo tiếng Việt rõ ràng và màn hình xác nhận kèm mã yêu cầu.

## Công nghệ sử dụng

- React 19 & TypeScript
- Vite 8
- React Router DOM
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Hook Form & Zod

## Cấu trúc thư mục

```text
src/
├── components/
│   ├── booking/       # Biểu mẫu yêu cầu đặt hoa & xác nhận
│   ├── common/        # Accordion, PageTransition, SectionHeading, ScrollToTop
│   ├── gallery/       # ProductGallery với zoom & lightbox
│   ├── layout/        # MainLayout
│   ├── navigation/    # Header & Footer responsive
│   ├── products/      # ProductCard với chọn nhanh biến thể
│   └── variants/      # VariantSelector theo hình ảnh & bảng màu
├── data/              # Dữ liệu mẫu (categories.ts, flowers.ts)
├── hooks/             # useDocumentTitle, useProductFilters
├── pages/             # 6 trang chính (Home, Collections, FlowerDetail, About, Contact, Booking)
├── routes/            # Cấu hình định tuyến AppRoutes
├── services/          # flowerService (lớp trừu tượng sẵn sàng tích hợp REST API)
├── styles/            # Design tokens & style toàn cục
├── types/             # TypeScript interfaces
└── utils/             # Định dạng tiền tệ VND, ngày tháng, helpers
```

## Chạy dự án cục bộ

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

## Tích hợp REST API trong tương lai

Toàn bộ dữ liệu và thao tác gửi yêu cầu đặt hoa được tách qua lớp [`src/services/flowerService.ts`](src/services/flowerService.ts). Khi backend sẵn sàng, chỉ cần thay thế nội dung các phương thức mock bằng lời gọi `fetch`/`axios` tương ứng mà không phải chỉnh sửa giao diện.
