import { CouponsRepository } from "./coupons.repository";
import { calculateDiscount, serializePrisma } from "../../utils";

export class CouponsService {
  private repo = new CouponsRepository();

  async validateCoupon(code: string, subtotal: number) {
    const coupon = await this.repo.findByCode(code);
    if (!coupon) {
      return { valid: false, message: "Invalid coupon code" };
    }
    if (!coupon.isActive) {
      return { valid: false, message: "Coupon is no longer active" };
    }
    if (coupon.expiresAt && new Date() > coupon.expiresAt) {
      return { valid: false, message: "Coupon has expired" };
    }
    if (coupon.minOrderValue && subtotal < Number(coupon.minOrderValue)) {
      return { valid: false, message: `Minimum order value of ₹${coupon.minOrderValue} required` };
    }
    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return { valid: false, message: "Coupon usage limit reached" };
    }

    const discountAmount = calculateDiscount(subtotal, coupon.type, Number(coupon.value));

    return {
      valid: true,
      coupon: serializePrisma(coupon),
      discountAmount,
    };
  }

  async getActiveCoupons() {
    const coupons = await this.repo.findAll();
    return serializePrisma(coupons.filter((c) => c.isActive));
  }
}
