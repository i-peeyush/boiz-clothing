import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  amount: number | string,
  currency = "INR",
  locale = "en-IN"
): string {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function getLoyaltyTier(points: number): string {
  if (points >= 10000) return "DIAMOND";
  if (points >= 5000) return "GOLD";
  if (points >= 1000) return "SILVER";
  return "BRONZE";
}

export function serializePrisma<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}