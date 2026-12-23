import { motion } from 'framer-motion';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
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
    'Khám phá toàn bộ bộ sưu tập hoa tươi nghệ thuật tại Mộc Hoa Atelier: hoa sinh nhật, hoa tình yêu, hoa cưới, hoa khai trương và hoa theo mùa.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as FlowerCategoryId | 'all') || 'all';
  const validCat: FlowerCategoryId | 'all' =
    initialCat === 'all' || categories.some((c) => c.id === initialCat) ? initialCat : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useProductFilters(flowerProducts, {
    category: validCat,
    searchQuery,
    sortBy,
  });

  const handleCategoryChange = (catId: FlowerCategoryId | 'all') => {
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }
    setSearchParams(next, { replace: true });
    setMobileFilterOpen(false);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSortBy('featured');
    handleCategoryChange('all');
  };

  const activeCategoryObj =
    validCat === 'all' ? undefined : categories.find((c) => c.id === validCat);

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-10 lg:pb-32 lg:pt-36">
        {/* Editorial Page Header */}
        <div className="border-b border-[#DED8CC] pb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#85847D]">
            Catalog · Showroom trực tuyến
          </p>
          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-4xl leading-[1.1] text-[#292B26] sm:text-5xl lg:text-6xl">
                {activeCategoryObj ? activeCategoryObj.name : 'Bộ sưu tập hoa'}
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#57564F]">
                {activeCategoryObj
                  ? activeCategoryObj.description
                  : 'Từng thiết kế hoa đều sở hữu nhiều phiên bản màu sắc để bạn dễ dàng lựa chọn sắc thái đồng điệu nhất với cảm xúc và không gian.'}
              </p>
            </div>
            <p className="shrink-0 text-xs uppercase tracking-[0.18em] text-[#85847D]">
              Hiển thị <strong className="font-medium text-[#292B26]">{filteredProducts.length}</strong> mẫu hoa
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Desktop Category Filter Tabs */}
            <div className="hidden flex-wrap items-center gap-2 lg:flex" role="tablist" aria-label="Lọc theo danh mục">
              <button
                id="filter-cat-all"
                type="button"
                role="tab"
                aria-selected={validCat === 'all'}
                onClick={() => handleCategoryChange('all')}
                className={cn(
                  'px-4 py-2 text-[12px] tracking-[0.06em] transition-colors',
                  validCat === 'all'
                    ? 'bg-[#405343] text-[#F8F6F1]'
                    : 'bg-[#EFEAE1]/75 text-[#292B26] hover:bg-[#E3DCCF]'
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
                    onClick={() => handleCategoryChange(cat.id)}
                    className={cn(
                      'px-4 py-2 text-[12px] tracking-[0.06em] transition-colors',
                      isActive
                        ? 'bg-[#405343] text-[#F8F6F1]'
                        : 'bg-[#EFEAE1]/75 text-[#292B26] hover:bg-[#E3DCCF]'
                    )}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Mobile Filter Trigger */}
            <div className="flex items-center justify-between gap-3 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileFilterOpen((prev) => !prev)}
                className="inline-flex h-11 items-center gap-2 border border-[#D4CEC2] px-4 text-xs font-medium uppercase tracking-[0.12em] text-[#292B26]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
                Danh mục: {activeCategoryObj ? activeCategoryObj.name : 'Tất cả'}
              </button>
            </div>

            {/* Search + Sort */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#85847D]"
                  strokeWidth={1.5}
                />
                <input
                  id="collections-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên hoa, màu sắc..."
                  className="h-11 w-full border border-[#D4CEC2] bg-transparent pl-10 pr-9 text-sm text-[#292B26] placeholder:text-[#B8B5AD] focus:border-[#405343] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Xóa từ khóa tìm kiếm"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#85847D] hover:text-[#292B26]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                id="collections-sort-select"
                aria-label="Sắp xếp sản phẩm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 border border-[#D4CEC2] bg-transparent px-3.5 text-sm text-[#292B26] focus:border-[#405343] focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-[#F8F6F1]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Expandable Category List */}
          {mobileFilterOpen && (
            <div className="flex flex-wrap gap-2 border-y border-[#DED8CC] py-4 lg:hidden">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={cn(
                  'px-3.5 py-2 text-xs transition-colors',
                  validCat === 'all' ? 'bg-[#405343] text-[#F8F6F1]' : 'bg-[#EFEAE1] text-[#292B26]'
                )}
              >
                Tất cả
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={cn(
                    'px-3.5 py-2 text-xs transition-colors',
                    validCat === cat.id
                      ? 'bg-[#405343] text-[#F8F6F1]'
                      : 'bg-[#EFEAE1] text-[#292B26]'
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard
                  product={product}
                  aspectClass={idx % 4 === 1 ? 'aspect-[4/5]' : 'aspect-[3/4]'}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="my-20 flex flex-col items-center justify-center border border-[#DED8CC] bg-[#EFEAE1]/40 px-6 py-20 text-center">
            <p className="font-serif text-3xl text-[#292B26]">
              Không tìm thấy mẫu hoa phù hợp
            </p>
            <p className="mt-3 max-w-md text-sm text-[#85847D]">
              Thử thay đổi từ khóa tìm kiếm hoặc chọn lại danh mục để khám phá các thiết kế khác
              của Mộc Hoa Atelier.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 inline-flex h-11 items-center gap-2 bg-[#405343] px-6 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F6F1] transition-colors hover:bg-[#314033]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              Đặt lại bộ lọc
            </button>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
