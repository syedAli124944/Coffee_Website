export interface ProductVariant {
  size: string; // e.g. "250g", "500g", "1kg"
  price: number;
  weightGrams: number;
  inStock: boolean;
}

export type GrindType = 'Whole Bean' | 'Filter / Pour Over' | 'Espresso' | 'French Press' | 'Aeropress';

export interface Product {
  id: string;
  slug: string;
  name: string;
  origin: string;
  region: string;
  altitude: string;
  processMethod: string; // "Washed", "Natural", "Honey", "Anaerobic"
  roastLevel: 'Light' | 'Light-Medium' | 'Medium' | 'Medium-Dark' | 'Dark';
  tastingNotes: string[];
  description: string;
  detailedStory: string;
  basePrice: number;
  currency: string;
  variants: ProductVariant[];
  images: string[];
  stockQuantity: number;
  sku: string;
  recommendedBrew: string;
  flavorProfile: {
    acidity: number; // 1-5
    sweetness: number; // 1-5
    body: number; // 1-5
    roast: number; // 1-5
  };
  harvestYear: string;
  farm: string;
  isFeatured?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  size: string;
  grindType: GrindType;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  freeShippingThreshold: number;
  discount: number;
  total: number;
}

export interface DeliveryAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type OrderStatus = 'PENDING' | 'PAID' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';

export interface OrderItem {
  productId: string;
  productName: string;
  productSlug: string;
  size: string;
  grindType: GrindType;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  orderStatus: OrderStatus;
  deliveryAddress: DeliveryAddress;
  stripePaymentIntentId?: string;
  stripeSessionId?: string;
  trackingNumber?: string;
  createdAt: string;
  estimatedDeliveryDate: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  createdAt: string;
  savedAddresses?: DeliveryAddress[];
}

export interface RoasterItem {
  id: string;
  name: string;
  type: 'ROASTER' | 'ORIGIN' | 'BLEND' | 'ESTATE';
  origin: string;
  partnerCity: string;
  count: number;
  description: string;
}

export interface EventItem {
  id: string;
  date: string;
  formattedDate: string;
  title: string;
  type: string;
  location: string;
  spotsLeft: number;
  price: number;
  time: string;
  description: string;
}

export interface EateryItem {
  id: string;
  slug: string;
  name: string;
  category: 'Breads & Toast' | 'Pancakes & Sweets' | 'Pastries & Buns' | 'Savory Tartines';
  tag?: string;
  price: number;
  description: string;
  ingredients: string[];
  pairingCoffee: string;
  calories?: string;
  dietary: ('Vegetarian' | 'Vegan' | 'Nut-Free' | 'Dairy-Free' | 'House Specialty')[];
  image: string;
  isPopular?: boolean;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  authorAvatar?: string;
  authorTitle?: string;
  rating: number; // 1-5
  date: string;
  formattedDate: string;
  title: string;
  content: string;
  productOrExperience?: string;
  isVerifiedBuyer: boolean;
  helpfulCount: number;
  tags?: string[];
}
