import { Router } from "express";
import { ReviewsController } from "./reviews.controller";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.get("/product/:productId", ReviewsController.getProductReviews);
router.post("/", requireAuth, ReviewsController.createReview);
router.post("/:reviewId/helpful", ReviewsController.markHelpful);

export default router;
