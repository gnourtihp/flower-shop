import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { WishlistVariantModal } from '../components/wishlist/WishlistVariantModal';
import { flowerProducts } from '../data/flowers';
import {
  WishlistContext,
  type WishlistContextValue,
  type WishlistItem,
} from '../hooks/useWishlist';
import type { FlowerProduct } from '../types/flower';

const STORAGE_KEY = 'moc-hoa-wishlist-v1';

const productById = new Map(flowerProducts.map((p) => [p.id, p]));

function makeEntryKey(productId: string, variantId: string): string {
  return `${productId}:${variantId}`;
}

function readStoredWishlist(): WishlistItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const result: WishlistItem[] = [];
    for (const entry of parsed) {
      if (
        !entry ||
        typeof entry !== 'object' ||
        !('productId' in entry) ||
        typeof entry.productId !== 'string'
      ) {
        continue;
      }

      const product = productById.get(entry.productId);
      if (!product || product.variants.length === 0) continue;

      const rawVariantId =
        'variantId' in entry && typeof entry.variantId === 'string'
          ? entry.variantId
          : undefined;
      const resolvedVariantId =
        rawVariantId && product.variants.some((v) => v.id === rawVariantId)
          ? rawVariantId
          : product.variants[0].id;

      const key = makeEntryKey(product.id, resolvedVariantId);
      if (seen.has(key)) continue;
      seen.add(key);

      result.push({
        productId: product.id,
        variantId: resolvedVariantId,
        addedAt:
          'addedAt' in entry && typeof entry.addedAt === 'string'
            ? entry.addedAt
            : new Date().toISOString(),
      });
    }
    return result;
  } catch {
    return [];
  }
}

function writeStoredWishlist(items: WishlistItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

interface PendingModalState {
  product: FlowerProduct;
  initialVariantId?: string;
  onConfirmed?: (variantId: string) => void;
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>(() => readStoredWishlist());
  const [modalState, setModalState] = useState<PendingModalState | null>(null);

  useEffect(() => {
    writeStoredWishlist(items);
  }, [items]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setItems(readStoredWishlist());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const wishlistedKeys = useMemo(
    () => new Set(items.map((item) => makeEntryKey(item.productId, item.variantId))),
    [items]
  );

  const isWishlisted = useCallback(
    (productId: string, variantId?: string) => {
      if (variantId) {
        return wishlistedKeys.has(makeEntryKey(productId, variantId));
      }
      return items.some((item) => item.productId === productId);
    },
    [items, wishlistedKeys]
  );

  const addToWishlist = useCallback((productId: string, variantId: string) => {
    setItems((prev) => {
      const exists = prev.some(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (exists) return prev;
      return [
        { productId, variantId, addedAt: new Date().toISOString() },
        ...prev,
      ];
    });
  }, []);

  const removeFromWishlist = useCallback(
    (productId: string, variantId?: string) => {
      setItems((prev) =>
        prev.filter((item) => {
          if (item.productId !== productId) return true;
          if (variantId) return item.variantId !== variantId;
          return false;
        })
      );
    },
    []
  );

  const toggleWishlist = useCallback((productId: string, variantId: string) => {
    setItems((prev) => {
      const exists = prev.some(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (exists) {
        return prev.filter(
          (item) => !(item.productId === productId && item.variantId === variantId)
        );
      }
      return [
        { productId, variantId, addedAt: new Date().toISOString() },
        ...prev,
      ];
    });
  }, []);

  const clearWishlist = useCallback(() => {
    setItems([]);
  }, []);

  const openWishlistModal = useCallback(
    (
      product: FlowerProduct,
      initialVariantId?: string,
      onConfirmed?: (variantId: string) => void
    ) => {
      setModalState({ product, initialVariantId, onConfirmed });
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setModalState(null);
  }, []);

  const handleConfirmModal = useCallback(
    (productId: string, variantId: string) => {
      addToWishlist(productId, variantId);
      modalState?.onConfirmed?.(variantId);
      setModalState(null);
    },
    [addToWishlist, modalState]
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      items,
      count: items.length,
      isWishlisted,
      addToWishlist,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      openWishlistModal,
    }),
    [
      items,
      isWishlisted,
      addToWishlist,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      openWishlistModal,
    ]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
      <WishlistVariantModal
        product={modalState?.product ?? null}
        initialVariantId={modalState?.initialVariantId}
        isVariantWishlisted={isWishlisted}
        onConfirm={handleConfirmModal}
        onClose={handleCloseModal}
      />
    </WishlistContext.Provider>
  );
}
