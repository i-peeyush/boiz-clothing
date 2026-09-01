import { Router } from "express";
import {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateInventory,
  getCategories,
  getCollections,
  searchProducts,
  getRelatedProducts,
  syncProductImages,
  getHomepageData,
} from "../controllers/products";
import { validate, validateQuery, validateParams } from "../middleware/validation";
import { productSchema, productFiltersSchema } from "../validations";
import { z } from "zod";
import { authMiddleware, adminMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", validateQuery(productFiltersSchema), getProducts);
router.get("/search", validateQuery(z.object({ q: z.string().optional() })), searchProducts);
router.get("/homepage", getHomepageData);
router.get("/categories", getCategories);
router.get("/collections", getCollections);
router.get("/:slug", validateParams(z.object({ slug: z.string() })), getProductBySlug);
router.get("/id/:id", validateParams(z.object({ id: z.string() })), getProductById);
router.get("/:id/related", validateParams(z.object({ id: z.string() })), getRelatedProducts);

router.post("/", adminMiddleware, validate(productSchema), createProduct);
router.put("/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), validate(productSchema.partial()), updateProduct);
router.delete("/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), deleteProduct);
router.patch("/:id/inventory", adminMiddleware, validateParams(z.object({ id: z.string() })), validate(z.object({ stock: z.number().int().min(0) })), updateInventory);
router.post("/:id/images", adminMiddleware, validateParams(z.object({ id: z.string() })), validate(z.object({ urls: z.array(z.string()) })), syncProductImages);

export default router;