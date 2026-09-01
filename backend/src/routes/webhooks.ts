import { Router, raw } from "express";
import { stripeWebhook } from "../controllers/webhooks/stripe";
import { razorpayWebhook } from "../controllers/webhooks/razorpay";

const router = Router();

// Stripe webhook needs raw body
router.post("/stripe", raw({ type: "application/json" }), stripeWebhook);
router.post("/razorpay", razorpayWebhook);

export default router;