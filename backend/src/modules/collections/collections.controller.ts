import { Request, Response } from "express";
import { CollectionsService } from "./collections.service";

const service = new CollectionsService();

export class CollectionsController {
  static async getCollections(req: Request, res: Response) {
    try {
      const result = await service.getCollections();
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch collections" });
    }
  }

  static async getCollectionBySlug(req: Request, res: Response) {
    try {
      const slug = String(req.params.slug);
      const collection = await service.getCollectionBySlug(slug);
      if (!collection) return res.status(404).json({ error: "Collection not found" });
      res.json(collection);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch collection" });
    }
  }
}
