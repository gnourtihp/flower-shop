import { categories } from '../data/categories';
import { flowerProducts } from '../data/flowers';
import type {
  BookingRequestPayload,
  BookingSubmissionResult,
  CustomBookingRequestPayload,
  CustomBookingSubmissionResult,
  FlowerCategory,
  FlowerProduct,
} from '../types/flower';

/**
 * Service layer designed as a drop-in seam for future REST API integration.
 * Replace mock implementations with fetch/axios calls when the backend is ready.
 */
export const flowerService = {
  async getCategories(): Promise<FlowerCategory[]> {
    return Promise.resolve(categories);
  },

  async getProducts(): Promise<FlowerProduct[]> {
    return Promise.resolve(flowerProducts);
  },

  async getFeaturedProducts(): Promise<FlowerProduct[]> {
    return Promise.resolve(flowerProducts.filter((product) => product.featured));
  },

  async getProductBySlug(slug: string): Promise<FlowerProduct | undefined> {
    return Promise.resolve(flowerProducts.find((product) => product.slug === slug));
  },

  async getProductById(id: string): Promise<FlowerProduct | undefined> {
    return Promise.resolve(flowerProducts.find((product) => product.id === id));
  },

  async getRelatedProducts(currentSlug: string, category: string, limit = 4): Promise<FlowerProduct[]> {
    const sameCategory = flowerProducts.filter(
      (p) => p.slug !== currentSlug && p.category === category
    );
    const others = flowerProducts.filter(
      (p) => p.slug !== currentSlug && p.category !== category
    );
    return Promise.resolve([...sameCategory, ...others].slice(0, limit));
  },

  async submitBookingRequest(payload: BookingRequestPayload): Promise<BookingSubmissionResult> {
    // Simulate realistic network latency
    await new Promise((resolve) => setTimeout(resolve, 650));

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');

    return {
      bookingCode: `MH-${datePart}-${randomCode}`,
      submittedAt: new Date().toISOString(),
      payload,
    };
  },

  async submitCustomBookingRequest(
    payload: CustomBookingRequestPayload
  ): Promise<CustomBookingSubmissionResult> {
    await new Promise((resolve) => setTimeout(resolve, 650));

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');

    return {
      bookingCode: `MH-TK-${datePart}-${randomCode}`,
      submittedAt: new Date().toISOString(),
      payload,
    };
  },
};
