import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice } from '../../utils/format';

export function WishlistPage() {
  useDocumentTitle(
    'Danh sách yêu thích',
    'Các mẫu hoa nghệ thuật bạn đã lưu vào danh sách yêu thích tại Mộc Hoa Atelier.'
  );

  const { items, removeFromWishlist, clearWishlist } = useWishlist();

  const wishlistedEntries = items
    .map((item) => {
      const product = flowerProducts.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      return variant ? { product, variant } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-8">
        {/* Clean Page Header */}
        <div className="flex flex-col gap-4 border-b border-[#E0E0E0] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-black sm:text-3xl">
              Danh sách yêu thích
            </h1>
            <p className="mt-1.5 max-w-2xl text-[13px] text-[#666666] sm:text-[14px]">
              {wishlistedEntries.length > 0
                ? `Bạn đang lưu ${wishlistedEntries.length} phiên bản hoa yêu thích trên trình duyệt này.`
                : 'Lưu lại những mẫu hoa bạn yêu thích để tiện xem lại và đặt hoa bất cứ lúc nào.'}
            </p>
          </div>

          {wishlistedEntries.length > 0 && (
            <button
              id="wishlist-clear-all-btn"
              type="button"
              onClick={clearWishlist}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start border border-[#DCDCDC] bg-white px-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] transition-colors hover:border-black hover:text-black sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              Xóa tất cả
            </button>
          )}
        </div>

        {/* Horizontal Variant List or Empty State */}
        {wishlistedEntries.length > 0 ? (
          <div className="divide-y divide-[#E0E0E0] border-b border-[#E0E0E0]">
            {wishlistedEntries.map(({ product, variant }) => {
              const detailUrl = `/flowers/${product.slug}?variant=${variant.id}`;
              return (
                <article
                  key={`${product.id}-${variant.id}`}
                  className="flex items-center gap-4 py-4 sm:gap-6 sm:py-5"
                >
                  {/* Ảnh variant */}
                  <Link
                    to={detailUrl}
                    className="aspect-[3/4] w-20 shrink-0 overflow-hidden bg-[#F4F4F4] sm:w-24"
                  >
                    <img
                      src={variant.thumbnail}
                      alt={`${product.name} — ${variant.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </Link>

                  {/* Thông tin variant: Tên, Mã sản phẩm, Màu sắc, Giá, Icon tim */}
                  <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <div className="min-w-0 space-y-1">
                      <Link
                        to={detailUrl}
                        className="block truncate text-[14px] font-medium text-[#1B1B1B] hover:underline sm:text-[15px]"
                      >
                        {product.name}
                      </Link>

                      <p className="text-[11px] uppercase tracking-[0.06em] text-[#757575]">
                        Mã: {variant.id}
                      </p>

                      <div className="flex items-center gap-2 text-[12px] text-[#444444]">
                        <span
                          className="inline-block h-3.5 w-3.5 shrink-0 border border-black/15"
                          style={{ backgroundColor: variant.color }}
                        />
                        <span className="truncate">{variant.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-6">
                      <span className="tabular-price text-[14px] font-bold text-black sm:text-[15px]">
                        {formatPrice(variant.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id, variant.id)}
                        aria-label={`Bỏ ${product.name} (${variant.name}) khỏi danh sách yêu thích`}
                        aria-pressed={true}
                        className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E0E0E0] bg-white transition-colors hover:border-black active:scale-95"
                      >
                        <Heart
                          className="h-4 w-4 fill-[#D92D20] text-[#D92D20]"
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="my-14 border border-[#E0E0E0] bg-[#F4F4F4] px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#DCDCDC] bg-white text-[#1B1B1B]">
              <Heart className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <p className="mt-4 text-xl font-bold text-black">
              Chưa có mẫu hoa yêu thích nào
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#666666]">
              Nhấn biểu tượng trái tim trên mỗi sản phẩm để thêm vào danh sách yêu thích của riêng
              bạn.
            </p>
            <Link
              to="/collections"
              className="mt-6 inline-flex h-11 items-center gap-2 bg-black px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#333333]"
            >
              Khám phá bộ sưu tập
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
