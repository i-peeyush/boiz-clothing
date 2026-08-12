import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  amount: number | string,
  currency = "INR",
  locale = "en-IN"
) {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function generateOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `BOIZ-${timestamp}-${random}`;
}

export function calculateDiscount(
  subtotal: number,
  type: "PERCENTAGE" | "FIXED",
  value: number
) {
  if (type === "PERCENTAGE") {
    return Math.min(subtotal, (subtotal * value) / 100);
  }
  return Math.min(subtotal, value);
}

export function getLoyaltyTier(points: number) {
  if (points >= 10000) return "DIAMOND";
  if (points >= 5000) return "GOLD";
  if (points >= 1000) return "SILVER";
  return "BRONZE";
}

export function estimateDelivery(days = 5) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

export function absoluteUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serializePrisma<T>(obj: T): T {
  if (obj === null || obj === undefined) return obj;

  if (obj instanceof Date) {
    return obj as any;
  }

  if (Array.isArray(obj)) {
    return obj.map(serializePrisma) as any;
  }

  if (typeof obj === "object") {
    if (typeof (obj as any).toNumber === "function") {
      return (obj as any).toNumber();
    }
    const serialized: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
      serialized[key] = serializePrisma((obj as any)[key]);
    }
    return serialized as any;
  }

  return obj;
}
