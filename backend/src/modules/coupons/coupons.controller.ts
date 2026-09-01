import { Request, Response } from "express";
import { CouponsService } from "./coupons.service";

const service = new CouponsService();

export class CouponsController {
  static async validate(req: Request, res: Response) {
    try {
      const { code, subtotal } = req.body;
      if (!code || subtotal === undefined) {
        return res.status(400).json({ error: "Code and subtotal are required" });
      }
      const result = await service.validateCoupon(code, Number(subtotal));
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to validate coupon" });
    }
  }

  static async getCoupons(req: Request, res: Response) {
    try {
      const coupons = await service.getActiveCoupons();
      res.json(coupons);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch coupons" });
    }
  }
}
