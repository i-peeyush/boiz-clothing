import { Request, Response } from "express";
import { CategoriesService } from "./categories.service";

const service = new CategoriesService();

export class CategoriesController {
  static async getCategories(req: Request, res: Response) {
    try {
      const result = await service.getCategories();
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch categories" });
    }
  }

  static async getCategoryBySlug(req: Request, res: Response) {
    try {
      const slug = String(req.params.slug);
      const category = await service.getCategoryBySlug(slug);
      if (!category) return res.status(404).json({ error: "Category not found" });
      res.json(category);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch category" });
    }
  }
}
