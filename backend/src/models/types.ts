export type CollectionType = 'romeo' | 'juliet';

export interface ProductVariant {
  id: string;
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  collection: CollectionType;
  category: string;
  image: string;
  modelImage?: string;
  galleryImages: string[];
  variants?: ProductVariant[];
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  rating: number;
  reviewCount: number;
  featured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  tags: string[];
  specifications: { [key: string]: string };
  romanticNote?: string;
  deliveryEstimate?: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants: { [variantName: string]: string };
}

export type OrderStatus = 'Pending' | 'Gift Wrapping' | 'Out for Delivery' | 'Delivered' | 'pending_confirmation' | 'confirmed' | 'dispatched';

export interface OrderRequest {
  id: string;
  orderNumber: string;
  items: CartItem[];
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode?: string;
    notes?: string;
    giftWrap?: boolean;
    giftMessage?: string;
  };
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  createdAt: string;
  status: OrderStatus;
}

export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string;
  createdAt: string;
}

export interface ConciergeInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Resolved';
  createdAt: string;
}
