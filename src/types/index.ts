export type CategoryType =
  | 'All'
  | 'Watches'
  | 'Leather Goods'
  | 'Audio Tech'
  | 'Fragrance'
  | 'Apparel'
  | 'Accessories'
  | 'Cosmetics'
  | "Women's Unstitched"
  | "Women's Stitched";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: CategoryType;
  subcategory?: string;
  stock: number;
  sku: string;
  rating: number;
  reviewsCount: number;
  image: string;
  features: string[];
  tags: string[];
  isFeatured?: boolean;
  colors?: { name: string; hex: string; image?: string }[];
  sizes?: string[];
  lowStockThreshold: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type PaymentMethodType = 'card' | 'jazzcash' | 'easypaisa' | 'paypal' | 'cod' | 'bank_transfer';

export type OrderStatus = 'Placed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  shippingMethod: {
    id: string;
    name: string;
    price: number;
    estimatedDays: string;
  };
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethodType;
  paymentStatus: 'Paid' | 'Pending Cash on Delivery' | 'Verifying';
  orderStatus: OrderStatus;
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  memberTier: string;
  joinedDate: string;
  avatarUrl?: string;
  addresses: (ShippingAddress & { id: string })[];
  notifications: {
    orderUpdates: boolean;
    promotionalOffers: boolean;
    inventoryAlerts: boolean;
  };
}

export interface InventoryLogEntry {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  timestamp: string;
  change: number; // positive for restock, negative for sale
  resultingStock: number;
  type: 'sale' | 'restock' | 'adjustment';
  notes: string;
}

export type PageView = 'home' | 'shop' | 'cart' | 'checkout' | 'about' | 'contact' | 'profile' | 'inventory';
