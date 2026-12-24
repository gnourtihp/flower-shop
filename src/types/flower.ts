export type FlowerCategoryId =
  | 'birthday'
  | 'romantic'
  | 'wedding'
  | 'opening'
  | 'seasonal';

export type FlowerOccasionId =
  | 'christmas'
  | 'graduation'
  | 'valentine'
  | 'birthday'
  | 'opening'
  | 'wedding'
  | 'housewarming'
  | 'gratitude'
  | 'anniversary'
  | 'womens-day'
  | 'teachers-day'
  | 'tet';

export interface FlowerOccasion {
  id: FlowerOccasionId;
  name: string;
  description: string;
  image: string;
  featured: boolean;
  productIds: string[];
}

export interface FlowerCategory {
  id: FlowerCategoryId;
  slug: string;
  name: string;
  englishName: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface FlowerVariant {
  id: string;
  name: string;
  englishName: string;
  description: string;
  price: number;
  color: string;
  colorName: string;
  thumbnail: string;
  images: string[];
  flowerComposition?: string;
}

export interface FlowerProductDetails {
  flowerTypes: string[];
  arrangementStyle: string;
  packaging: string;
  careInstructions: string[];
  customization: string;
  dimensions: string;
  leadTime: string;
}

export interface FlowerProduct {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  shortDescription: string;
  description: string;
  category: FlowerCategoryId;
  basePrice: number;
  variants: FlowerVariant[];
  featured: boolean;
  badge?: string;
  editorialAspect?: 'portrait' | 'tall' | 'square';
  tags: string[];
  details: FlowerProductDetails;
  createdAt: string;
}

export interface BookingRequestPayload {
  customerName: string;
  phoneNumber: string;
  email?: string;
  productId: string;
  variantId: string;
  quantity: number;
  deliveryDate: string;
  deliveryAddress: string;
  customizeDesign?: boolean;
  notes?: string;
}

export interface BookingSubmissionResult {
  bookingCode: string;
  submittedAt: string;
  payload: BookingRequestPayload;
}

export interface CustomReferenceImage {
  id: string;
  name: string;
  dataUrl: string;
}

export interface CustomBookingRequestPayload {
  customerName: string;
  phoneNumber: string;
  email?: string;
  occasion: string;
  colorTone: string;
  budgetRange: string;
  designDescription: string;
  referenceImages: CustomReferenceImage[];
  deliveryDate: string;
  deliveryAddress: string;
  notes?: string;
}

export interface CustomBookingSubmissionResult {
  bookingCode: string;
  submittedAt: string;
  payload: CustomBookingRequestPayload;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'newest';
