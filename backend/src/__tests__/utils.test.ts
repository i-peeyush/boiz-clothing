import { describe, it, expect } from "vitest";
import { generateOrderNumber, estimateDelivery, calculateDiscount, serializePrisma, getLoyaltyTier } from "../utils";

describe("Backend E-Commerce Utilities", () => {
  it("generates unique BOIZ order numbers", () => {
    const num1 = generateOrderNumber();
    const num2 = generateOrderNumber();
    expect(num1).toMatch(/^BOIZ-[A-Z0-9]+-[A-Z0-9]+$/);
    expect(num2).toMatch(/^BOIZ-[A-Z0-9]+-[A-Z0-9]+$/);
    expect(num1).not.toEqual(num2);
  });

  it("estimates delivery date accurately", () => {
    const est = estimateDelivery(5);
    expect(est).toBeInstanceOf(Date);
    expect(est.getTime()).toBeGreaterThan(Date.now());
  });

  it("calculates percentage and fixed coupon discounts accurately", () => {
    // 10% discount on 2000 => 200
    const percentDiscount = calculateDiscount(2000, "PERCENTAGE", 10);
    expect(percentDiscount).toBe(200);

    // Fixed discount of 300 on 2000 => 300
    const fixedDiscount = calculateDiscount(2000, "FIXED", 300);
    expect(fixedDiscount).toBe(300);

    // Discount cannot exceed subtotal
    const excessDiscount = calculateDiscount(200, "FIXED", 500);
    expect(excessDiscount).toBe(200);
  });

  it("computes loyalty tier based on earned points", () => {
    expect(getLoyaltyTier(200)).toBe("BRONZE");
    expect(getLoyaltyTier(1500)).toBe("SILVER");
    expect(getLoyaltyTier(6000)).toBe("GOLD");
    expect(getLoyaltyTier(15000)).toBe("DIAMOND");
  });

  it("serializes Prisma Decimals and nested entities to JSON-friendly numbers", () => {
    const raw = {
      id: "prod-1",
      name: "Spider Couple Oversized T-Shirt",
      price: { toNumber: () => 1499 },
      tags: ["streetwear", "oversized"],
    };
    const serialized = serializePrisma(raw);
    expect(serialized.price).toBe(1499);
  });
});
