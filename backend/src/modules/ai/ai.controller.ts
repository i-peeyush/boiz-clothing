import { Request, Response } from "express";
import { AIService } from "./ai.service";

const service = new AIService();

export class AIController {
  static async getOutfit(req: Request, res: Response) {
    try {
      const productId = String(req.params.productId);
      const outfit = await service.getOutfitRecommendations(productId);
      res.json(outfit);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to get AI outfit recommendations" });
    }
  }

  static async recommendSize(req: Request, res: Response) {
    try {
      const { heightCm, weightKg, fitPreference } = req.body;
      const recommendation = await service.getRecommendedSize(
        Number(heightCm || 175),
        Number(weightKg || 70),
        fitPreference
      );
      res.json(recommendation);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to calculate recommended size" });
    }
  }
}
