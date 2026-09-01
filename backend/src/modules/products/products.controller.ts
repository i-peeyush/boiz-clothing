import { Request, Response } from "express";
import { ProductsService } from "./products.service";

const service = new ProductsService();

export class ProductsController {
  static async getProducts(req: Request, res: Response) {
    try {
      const page = req.query.page ? parseInt(String(req.query.page), 10) : 1;
      const limit = req.query.limit ? parseInt(String(req.query.limit), 10) : 12;
      const minPrice = req.query.minPrice ? parseFloat(String(req.query.minPrice)) : undefined;
      const maxPrice = req.query.maxPrice ? parseFloat(String(req.query.maxPrice)) : undefined;

      const params = {
        category: req.query.category ? String(req.query.category) : undefined,
        collection: req.query.collection ? String(req.query.collection) : undefined,
        gender: req.query.gender ? String(req.query.gender) : undefined,
        fit: req.query.fit ? String(req.query.fit) : undefined,
        material: req.query.material ? String(req.query.material) : undefined,
        color: req.query.color ? String(req.query.color) : undefined,
        size: req.query.size ? String(req.query.size) : undefined,
        minPrice,
        maxPrice,
        search: req.query.search ? String(req.query.search) : undefined,
        isFeatured: req.query.isFeatured === "true" ? true : undefined,
        isNewDrop: req.query.isNewDrop === "true" ? true : undefined,
        isLimitedEdition: req.query.isLimitedEdition === "true" ? true : undefined,
        isTrending: req.query.isTrending === "true" ? true : undefined,
        isBestSeller: req.query.isBestSeller === "true" ? true : undefined,
        sortBy: req.query.sortBy ? String(req.query.sortBy) : undefined,
        page,
        limit,
      };

      const result = await service.getProducts(params);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch products" });
    }
  }

  static async getProductBySlug(req: Request, res: Response) {
    try {
      const slug = String(req.params.slug);
      const product = await service.getProductBySlug(slug);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch product" });
    }
  }

  static async getProductById(req: Request, res: Response) {
    try {
      const idOrSlug = String(req.params.id);
      let product = await service.getProductById(idOrSlug);
      if (!product) {
        product = await service.getProductBySlug(idOrSlug);
      }
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch product" });
    }
  }
}
