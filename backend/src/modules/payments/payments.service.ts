import { stripe, createStripeCheckoutSession, refundStripePayment } from "../../services/stripe";
import { razorpay, createRazorpayOrder, verifyRazorpaySignature } from "../../services/razorpay";
import { OrdersRepository } from "../orders/orders.repository";

export class PaymentsService {
  private ordersRepo = new OrdersRepository();

  async createStripeSession(data: {
    orderId: string;
    orderNumber: string;
    items: any[];
    total: number;
    email: string;
    successUrl: string;
    cancelUrl: string;
  }) {
    return createStripeCheckoutSession(data);
  }

  async createRazorpayOrder(data: {
    amount: number;
    orderId: string;
    orderNumber: string;
    email: string;
  }) {
    return createRazorpayOrder(data);
  }

  async verifyRazorpayPayment(orderId: string, razorpayPaymentId: string, razorpayOrderId: string, signature: string) {
    const isValid = verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, signature);
    if (!isValid) {
      throw new Error("Invalid Razorpay payment signature");
    }
    await this.ordersRepo.updatePaymentStatus(orderId, "PAID", {
      razorpayPaymentId,
      razorpayOrderId,
    });
    return { success: true };
  }
}
