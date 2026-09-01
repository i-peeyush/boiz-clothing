import { Request, Response } from "express";
import { PaymentsService } from "./payments.service";

const service = new PaymentsService();

export class PaymentsController {
  static async createStripeIntent(req: Request, res: Response) {
    try {
      const { orderId, orderNumber, items, total, email, successUrl, cancelUrl } = req.body;
      const session = await service.createStripeSession({
        orderId,
        orderNumber,
        items,
        total: Number(total),
        email,
        successUrl,
        cancelUrl,
      });
      res.json(session);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create Stripe payment session" });
    }
  }

  static async createRazorpayOrder(req: Request, res: Response) {
    try {
      const { amount, orderId, orderNumber, email } = req.body;
      const order = await service.createRazorpayOrder({
        amount: Number(amount),
        orderId,
        orderNumber,
        email,
      });
      res.json(order);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create Razorpay order" });
    }
  }

  static async verifyRazorpay(req: Request, res: Response) {
    try {
      const { orderId, razorpayPaymentId, razorpayOrderId, signature } = req.body;
      const result = await service.verifyRazorpayPayment(orderId, razorpayPaymentId, razorpayOrderId, signature);
      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message || "Razorpay verification failed" });
    }
  }
}
