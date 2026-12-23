import { RotateCcw, Search, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { ProductCard } from '../../components/products/ProductCard';
import { categories } from '../../data/categories';
import { flowerProducts } from '../../data/flowers';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useProductFilters } from '../../hooks/useProductFilters';
import type { FlowerCategoryId, SortOption } from '../../types/flower';
import { cn } from '../../utils/format';

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Nổi bật nhất' },
  { value: 'newest', label: 'Mới nhất' },
  { value: 'price-asc', label: 'Giá: thấp đến cao' },
  { value: 'price-desc', label: 'Giá: cao đến thấp' },
  { value: 'name-asc', label: 'Tên: A – Z' },
];

export function CollectionsPage() {
  useDocumentTitle(
    'Bộ sưu tập hoa',
    'Khám phá toàn bộ bộ sưu tập hoa tươi nghệ thuật tại Mộc Hoa Atelier.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const rawCat = (searchParams.get('category') as FlowerCategoryId | 'all') || 'all';
  const validCat: FlowerCategoryId | 'all' =
    rawCat === 'all' || categories.some((c) => c.id === rawCat) ? rawCat : 'all';
  const searchQuery = searchParams.get('q') ?? '';
  const sortBy = (searchParams.get('sort') as SortOption) || 'featured';

  const filteredProducts = useProductFilters(flowerProducts, {
    category: validCat,
    searchQuery,
    sortBy,
  });

  const updateParam = (key: string, value: string, clearValue?: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === clearValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const activeCategoryObj =
    validCat === 'all' ? undefined : categories.find((c) => c.id === validCat);

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-6 md:pt-24 lg:px-8">
        {/* Clean Page Header */}
        <div className="pb-5">
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-black sm:text-3xl">
            {activeCategoryObj ? activeCategoryObj.name : 'Tất cả bộ sưu tập'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-[13px] text-[#666666] sm:text-[14px]">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Chọn nhanh ô màu bên dưới mỗi mẫu hoa để xem trước phiên bản màu sắc mà không cần chuyển trang.'}
          </p>
        </div>

        {/* Sticky-style Uniqlo Horizontal Underline Category Tabs */}
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-[#E0E0E0]" role="tablist" aria-label="Lọc theo danh mục">
          <button
            id="filter-cat-all"
            type="button"
            role="tab"
            aria-selected={validCat === 'all'}
            onClick={() => updateParam('category', 'all', 'all')}
            className={cn(
              'shrink-0 border-b-2 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors',
              validCat === 'all'
                ? 'border-black text-black'
                : 'border-transparent text-[#666666] hover:text-black'
            )}
          >
            Tất cả
          </button>
          {categories.map((cat) => {
            const isActive = validCat === cat.id;
            return (
              <button
                key={cat.id}
                id={`filter-cat-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => updateParam('category', cat.id, 'all')}
                className={cn(
                  'shrink-0 border-b-2 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors',
                  isActive
                    ? 'border-black text-black'
                    : 'border-transparent text-[#666666] hover:text-black'
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Compact Toolbar: Count + Search + Sort */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[#666666]">
            Hiển thị <strong className="font-semibold text-black">{filteredProducts.length}</strong>{' '}
            mẫu hoa
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
                strokeWidth={1.6}
              />
              <input
                id="collections-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Tìm tên hoa, màu sắc..."
                className="h-10 w-full border border-[#C4C4C4] bg-white pl-9 pr-8 text-[13px] text-black placeholder:text-[#8C8C8C] focus:border-black focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Xóa từ khóa"
                  onClick={() => updateParam('q', '')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#666666] hover:text-black"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              id="collections-sort-select"
              aria-label="Sắp xếp sản phẩm"
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value, 'featured')}
              className="h-10 border border-[#C4C4C4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4-Column Desktop / 3-Column Tablet / 2-Column Mobile Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="my-16 border border-[#E0E0E0] bg-[#F4F4F4] px-6 py-16 text-center">
            <p className="text-xl font-bold text-black">
              Không tìm thấy mẫu hoa phù hợp
            </p>
            <p className="mt-2 text-sm text-[#666666]">
              Thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ bộ sưu tập.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-10 items-center gap-2 bg-black px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#333333]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              Đặt lại bộ lọc
            </button>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
