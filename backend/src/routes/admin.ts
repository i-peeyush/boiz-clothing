import { Router } from "express";
import {
  getAdminStats,
  getAllOrders,
  updateSiteSettings,
  createBanner,
  deleteBanner,
  createCategory,
  deleteCategory,
  createCollection,
  deleteCollection,
  refundOrder,
  getAllCustomers,
  exportOrdersCSV,
  updateHomepageSection,
  addProductImage,
  addProductVideo,
  getAllCoupons,
  toggleCoupon,
  deleteCoupon,
  makeUserAdmin,
} from "../controllers/admin";
import { validate, validateParams, validateQuery } from "../middleware/validation";
import { siteSettingsSchema } from "../validations";
import { z } from "zod";
import { adminMiddleware } from "../middleware/auth";

const router = Router();

router.get("/stats", adminMiddleware, getAdminStats);
router.get("/orders", adminMiddleware, validateQuery(z.object({ status: z.string().optional(), paymentStatus: z.string().optional() })), getAllOrders);
router.get("/customers", adminMiddleware, getAllCustomers);
router.get("/orders/export", adminMiddleware, exportOrdersCSV);
router.get("/coupons", adminMiddleware, getAllCoupons);

router.put("/settings", adminMiddleware, validate(siteSettingsSchema), updateSiteSettings);
router.post("/banners", adminMiddleware, validate(z.object({ title: z.string(), subtitle: z.string().optional(), image: z.string(), link: z.string().optional(), ctaText: z.string().optional(), location: z.string().optional() })), createBanner);
router.delete("/banners/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), deleteBanner);
router.post("/categories", adminMiddleware, validate(z.object({ name: z.string(), slug: z.string(), description: z.string().optional(), image: z.string().optional() })), createCategory);
router.delete("/categories/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), deleteCategory);
router.post("/collections", adminMiddleware, validate(z.object({ name: z.string(), slug: z.string(), description: z.string().optional(), image: z.string().optional(), isFeatured: z.boolean().optional(), isLimited: z.boolean().optional() })), createCollection);
router.delete("/collections/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), deleteCollection);
router.post("/orders/:orderId/refund", adminMiddleware, validateParams(z.object({ orderId: z.string() })), refundOrder);
router.put("/homepage/:key", adminMiddleware, validateParams(z.object({ key: z.string() })), validate(z.object({ title: z.string().optional(), subtitle: z.string().optional(), content: z.any().optional(), isActive: z.boolean().optional() })), updateHomepageSection);
router.post("/products/:productId/images", adminMiddleware, validateParams(z.object({ productId: z.string() })), validate(z.object({ url: z.string(), alt: z.string().optional() })), addProductImage);
router.post("/products/:productId/videos", adminMiddleware, validateParams(z.object({ productId: z.string() })), validate(z.object({ url: z.string() })), addProductVideo);
router.patch("/coupons/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), validate(z.object({ isActive: z.boolean() })), toggleCoupon);
router.delete("/coupons/:id", adminMiddleware, validateParams(z.object({ id: z.string() })), deleteCoupon);
router.post("/users/admin", adminMiddleware, validate(z.object({ email: z.string().email() })), makeUserAdmin);

export default router;