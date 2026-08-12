import { describe, it, expect } from "vitest";
import {
  formatPrice,
  slugify,
  generateOrderNumber,
  calculateDiscount,
  getLoyaltyTier,
} from "@/lib/utils";

describe("utils", () => {
  it("formats price in INR", () => {
    expect(formatPrice(1299)).toContain("1,299");
  });

  it("slugifies text", () => {
    expect(slugify("BOIZ Oversized Tee")).toBe("boiz-oversized-tee");
  });

  it("generates order number with BOIZ prefix", () => {
    const orderNumber = generateOrderNumber();
    expect(orderNumber).toMatch(/^BOIZ-/);
  });

  it("calculates percentage discount", () => {
    expect(calculateDiscount(1000, "PERCENTAGE", 10)).toBe(100);
  });

  it("calculates fixed discount", () => {
    expect(calculateDiscount(1000, "FIXED", 150)).toBe(150);
  });

  it("returns correct loyalty tier", () => {
    expect(getLoyaltyTier(500)).toBe("BRONZE");
    expect(getLoyaltyTier(2000)).toBe("SILVER");
    expect(getLoyaltyTier(6000)).toBe("GOLD");
    expect(getLoyaltyTier(12000)).toBe("DIAMOND");
  });
});
