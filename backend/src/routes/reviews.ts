import { Router } from "express";
import {
  createReview,
  addToRecentlyViewed,
  getRecentlyViewed,
  getAIRecommendations,
  getSizeRecommendation,
} from "../controllers/reviews";
import { validate, validateParams, validateQuery } from "../middleware/validation";
import { reviewSchema } from "../validations";
import { z } from "zod";
import { authMiddleware, optionalAuthMiddleware } from "../middleware/auth";

const router = Router();

router.post("/", authMiddleware, validate(reviewSchema), createReview);
router.post("/recently-viewed", optionalAuthMiddleware, validate(z.object({ productId: z.string(), sessionId: z.string().optional() })), addToRecentlyViewed);
router.get("/recently-viewed", optionalAuthMiddleware, validateQuery(z.object({ sessionId: z.string().optional() })), getRecentlyViewed);
router.post("/recommendations", authMiddleware, validate(z.object({ productIds: z.array(z.string()) })), getAIRecommendations);
router.get("/size/:productId", validateParams(z.object({ productId: z.string() })), validateQuery(z.object({ height: z.string().optional(), weight: z.string().optional() })), getSizeRecommendation);

export default router;