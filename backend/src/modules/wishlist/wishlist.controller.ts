import { Request, Response } from "express";
import { WishlistService } from "./wishlist.service";

const service = new WishlistService();

export class WishlistController {
  static async getWishlist(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const items = await service.getWishlist(userId);
      res.json(items);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch wishlist" });
    }
  }

  static async addItem(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const { productId } = req.body;
      const item = await service.addItem(userId, productId);
      res.status(201).json(item);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to add to wishlist" });
    }
  }

  static async removeItem(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const productId = String(req.params.productId);
      const result = await service.removeItem(userId, productId);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to remove from wishlist" });
    }
  }
}
