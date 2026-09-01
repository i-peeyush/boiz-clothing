import { Request, Response } from "express";
import { UsersService } from "./users.service";

const service = new UsersService();

export class UsersController {
  static async getProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const profile = await service.getProfile(userId);
      res.json(profile);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch user profile" });
    }
  }

  static async updateProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const updated = await service.updateProfile(userId, req.body);
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update profile" });
    }
  }

  static async getRecentlyViewed(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const items = await service.getRecentlyViewed(userId);
      res.json(items);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch recently viewed" });
    }
  }

  static async addRecentlyViewed(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const { productId } = req.body;
      const item = await service.addRecentlyViewed(userId, productId);
      res.json(item);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to record recently viewed" });
    }
  }
}
