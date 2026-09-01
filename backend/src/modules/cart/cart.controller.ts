import { Request, Response } from "express";
import { CartService } from "./cart.service";

const service = new CartService();

export class CartController {
  static async getCart(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      const sessionId = req.headers["x-session-id"] ? String(req.headers["x-session-id"]) : undefined;
      const items = await service.getCart(userId, sessionId);
      res.json(items);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch cart" });
    }
  }

  static async addItem(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      const sessionId = req.headers["x-session-id"] ? String(req.headers["x-session-id"]) : undefined;
      const item = await service.addItem({ ...req.body, userId, sessionId });
      res.status(201).json(item);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to add item to cart" });
    }
  }

  static async updateQuantity(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const { quantity } = req.body;
      const item = await service.updateQuantity(id, Number(quantity));
      res.json(item);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update quantity" });
    }
  }

  static async removeItem(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const result = await service.removeItem(id);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to remove item" });
    }
  }

  static async clearCart(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      const sessionId = req.headers["x-session-id"] ? String(req.headers["x-session-id"]) : undefined;
      const result = await service.clearCart(userId, sessionId);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to clear cart" });
    }
  }
}
