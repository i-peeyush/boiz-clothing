export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string | null;
  sku: string;
  price: number;
  compareAtPrice: number | null;
  costPrice: number | null;
  stock: number;
  lowStockThreshold: number;
  isActive: boolean;
  isFeatured: boolean;
  isNewDrop: boolean;
  isLimitedEdition: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  gender: string | null;
  fit: string | null;
  material: string | null;
  washInstructions: string | null;
  deliveryInfo: string | null;
  features: string[];
  tags: string[];
  metaTitle: string | null;
  metaDescription: string | null;
  averageRating: number;
  reviewCount: number;
  viewCount: number;
  soldCount: number;
  images: ProductImage[];
  videos: ProductVideo[];
  variants: ProductVariant[];
  categories: ProductCategory[];
  collections: ProductCollection[];
  faqs: ProductFAQ[];
  reviews: Review[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt: string | null;
  sortOrder: number;
  is360: boolean;
  createdAt: string;
}

export interface ProductVideo {
  id: string;
  productId: string;
  url: string;
  thumbnail: string | null;
  sortOrder: number;
  createdAt: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: string;
  color: string;
  colorHex: string | null;
  sku: string;
  stock: number;
  price: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  productId: string;
  categoryId: string;
  category: Category;
}

export interface ProductCollection {
  productId: string;
  collectionId: string;
  collection: Collection;
  sortOrder: number;
}

export interface ProductFAQ {
  id: string;
  productId: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  parent: Category | null;
  children: Category[];
  products: ProductCategory[];
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  isFeatured: boolean;
  isLimited: boolean;
  sortOrder: number;
  products: ProductCollection[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  user: {
    firstName: string | null;
    lastName: string | null;
    imageUrl: string | null;
  };
  rating: number;
  title: string | null;
  content: string;
  isVerified: boolean;
  helpfulCount: number;
  images: string[];
  videoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  clerkId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
  role: "CUSTOMER" | "ADMIN";
  loyaltyPoints: number;
  loyaltyTier: string;
  referralCode: string;
  referredById: string | null;
  birthday: string | null;
  addresses: Address[];
  orders: Order[];
  reviews: Review[];
  wishlist: WishlistItem[];
  cart: CartItem[];
  compareList: CompareItem[];
  recentlyViewed: RecentlyViewed[];
  notifications: Notification[];
  savedCards: SavedCard[];
  userCoupons: UserCoupon[];
  abandonedCarts: AbandonedCart[];
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string | null;
  user: User | null;
  guestEmail: string | null;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentProvider: PaymentProvider | null;
  stripePaymentId: string | null;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  couponId: string | null;
  coupon: Coupon | null;
  couponCode: string | null;
  shippingAddressId: string | null;
  shippingAddress: Address | null;
  shippingAddressSnapshot: any;
  trackingNumber: string | null;
  trackingUrl: string | null;
  estimatedDelivery: string | null;
  notes: string | null;
  items: OrderItem[];
  returns: ReturnRequest[];
  invoiceUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product | null;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  size: string | null;
  color: string | null;
  image: string | null;
}

export enum OrderStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  PROCESSING = "PROCESSING",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  RETURNED = "RETURNED",
  EXCHANGED = "EXCHANGED",
}

export enum PaymentStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  FAILED = "FAILED",
  REFUNDED = "REFUNDED",
}

export enum PaymentProvider {
  STRIPE = "STRIPE",
  RAZORPAY = "RAZORPAY",
}

export interface Coupon {
  id: string;
  code: string;
  type: "PERCENTAGE" | "FIXED";
  value: number;
  minOrderValue: number | null;
  maxUses: number | null;
  usedCount: number;
  isActive: boolean;
  startsAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  order: Order;
  reason: string;
  type: string;
  status: "REQUESTED" | "APPROVED" | "REJECTED" | "COMPLETED";
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  createdAt: string;
}

export interface CartItem {
  id: string;
  userId: string | null;
  sessionId: string | null;
  productId: string;
  product: Product;
  quantity: number;
  size: string | null;
  color: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CompareItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  createdAt: string;
}

export interface RecentlyViewed {
  id: string;
  userId: string | null;
  sessionId: string | null;
  productId: string;
  product: Product;
  viewedAt: string;
}

export interface UserCoupon {
  id: string;
  userId: string;
  couponId: string;
  coupon: Coupon;
  isUsed: boolean;
  createdAt: string;
}

export interface AbandonedCart {
  id: string;
  userId: string | null;
  sessionId: string | null;
  email: string | null;
  items: any;
  total: number;
  recovered: boolean;
  emailedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  link: string | null;
  createdAt: string;
}

export interface SavedCard {
  id: string;
  userId: string;
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  stripePmId: string | null;
  createdAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  image: string;
  mobileImage: string | null;
  videoUrl: string | null;
  link: string | null;
  ctaText: string | null;
  sortOrder: number;
  isActive: boolean;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface HomepageSection {
  id: string;
  key: string;
  title: string | null;
  subtitle: string | null;
  content: any;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface SiteSettings {
  id: string;
  siteName: string;
  tagline: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  heroVideoUrl: string | null;
  heroTitle: string | null;
  heroSubtitle: string | null;
  heroCtaText: string | null;
  heroCtaLink: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  pinterestUrl: string | null;
  threadsUrl: string | null;
  linkedinUrl: string | null;
  facebookUrl: string | null;
  twitterUrl: string | null;
  tiktokUrl: string | null;
  supportEmail: string | null;
  supportPhone: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string | null;
  ogImage: string | null;
  updatedAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}