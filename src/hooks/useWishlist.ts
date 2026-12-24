import { createContext, useContext } from 'react';
import type { FlowerProduct } from '../types/flower';

export interface WishlistItem {
  productId: string;
  variantId: string;
  addedAt: string;
}

export interface WishlistContextValue {
  items: WishlistItem[];
  count: number;
  isWishlisted: (productId: string, variantId?: string) => boolean;
  addToWishlist: (productId: string, variantId: string) => void;
  toggleWishlist: (productId: string, variantId: string) => void;
  removeFromWishlist: (productId: string, variantId?: string) => void;
  clearWishlist: () => void;
  openWishlistModal: (
    product: FlowerProduct,
    initialVariantId?: string,
    onConfirmed?: (variantId: string) => void
  ) => void;
}

export const WishlistContext = createContext<WishlistContextValue | null>(null);

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return ctx;
}
