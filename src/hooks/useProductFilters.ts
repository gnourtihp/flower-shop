import { useMemo } from 'react';
import type { FlowerCategoryId, FlowerProduct, SortOption } from '../types/flower';
import { getMinPrice } from '../utils/format';

export interface ProductFilterState {
  category: FlowerCategoryId | 'all';
  searchQuery: string;
  sortBy: SortOption;
}

export function useProductFilters(products: FlowerProduct[], filters: ProductFilterState) {
  return useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        filters.category === 'all' || product.category === filters.category;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.name,
        product.englishName,
        product.shortDescription,
        ...product.tags,
        ...product.variants.map((v) => v.name),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return getMinPrice(a) - getMinPrice(b);
        case 'price-desc':
          return getMinPrice(b) - getMinPrice(a);
        case 'name-asc':
          return a.name.localeCompare(b.name, 'vi');
        case 'newest':
          return b.createdAt.localeCompare(a.createdAt);
        case 'featured':
        default:
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [products, filters.category, filters.searchQuery, filters.sortBy]);
}
