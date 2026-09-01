import { Request, Response } from "express";
import { ReviewsService } from "./reviews.service";

const service = new ReviewsService();

export class ReviewsController {
  static async getProductReviews(req: Request, res: Response) {
    try {
      const productId = String(req.params.productId);
      const page = req.query.page ? parseInt(String(req.query.page), 10) : 1;
      const limit = req.query.limit ? parseInt(String(req.query.limit), 10) : 10;
      const result = await service.getProductReviews(productId, page, limit);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch reviews" });
    }
  }

  static async createReview(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const review = await service.createReview({ ...req.body, userId });
      res.status(201).json(review);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to submit review" });
    }
  }

  static async markHelpful(req: Request, res: Response) {
    try {
      const reviewId = String(req.params.reviewId);
      const review = await service.markHelpful(reviewId);
      res.json(review);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update review" });
    }
  }
}
