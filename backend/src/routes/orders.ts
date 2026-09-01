import { Router } from "express";
import {
  validateCoupon,
  createOrder,
  getOrders,
  getOrderByNumber,
  updateOrderStatus,
  cancelOrder,
  createCoupon,
  subscribeNewsletter,
  trackAbandonedCart,
  createReturnRequest,
} from "../controllers/orders";
import { validate, validateParams, validateQuery } from "../middleware/validation";
import { createOrderSchema, updateOrderStatusSchema } from "../validations";
import { z } from "zod";
import { authMiddleware, adminMiddleware } from "../middleware/auth";

const router = Router();

router.post("/validate-coupon", validate(z.object({ code: z.string(), subtotal: z.number() })), validateCoupon);
router.post("/", authMiddleware, validate(createOrderSchema), createOrder);
router.get("/", authMiddleware, getOrders);
router.get("/:orderNumber", validateParams(z.object({ orderNumber: z.string() })), getOrderByNumber);
router.patch("/:orderId/status", adminMiddleware, validateParams(z.object({ orderId: z.string() })), validate(updateOrderStatusSchema), updateOrderStatus);
router.post("/:orderId/cancel", authMiddleware, validateParams(z.object({ orderId: z.string() })), cancelOrder);
router.post("/coupons", adminMiddleware, validate(z.object({ code: z.string(), type: z.enum(["PERCENTAGE", "FIXED"]), value: z.number(), minOrderValue: z.number().optional(), maxUses: z.number().optional(), isActive: z.boolean().optional(), startsAt: z.string().optional(), expiresAt: z.string().optional() })), createCoupon);
router.post("/newsletter", validate(z.object({ email: z.string().email() })), subscribeNewsletter);
router.post("/abandoned-cart", authMiddleware, validate(z.object({ items: z.array(z.any()), total: z.number(), email: z.string().email().optional(), sessionId: z.string().optional() })), trackAbandonedCart);
router.post("/returns", authMiddleware, validate(z.object({ orderId: z.string(), reason: z.string(), type: z.string().optional() })), createReturnRequest);

export default router;