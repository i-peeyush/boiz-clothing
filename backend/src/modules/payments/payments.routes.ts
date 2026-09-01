import { Router } from "express";
import { PaymentsController } from "./payments.controller";

const router = Router();

router.post("/stripe/create-intent", PaymentsController.createStripeIntent);
router.post("/razorpay/create-order", PaymentsController.createRazorpayOrder);
router.post("/razorpay/verify", PaymentsController.verifyRazorpay);

export default router;
