import { Request, Response } from "express";
import { prisma } from "@/config/prisma";
import { verifyRazorpaySignature } from "@/services/razorpay";
import { PaymentStatus, OrderStatus } from "@prisma/client";

export const razorpayWebhook = async (req: Request, res: Response) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const isValid = verifyRazorpaySignature(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  );

  if (!isValid) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  const order = await prisma.order.findFirst({
    where: { razorpayOrderId: razorpay_order_id },
    include: { items: true },
  });

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  await prisma.order.update({
    where: { id: order.id },
    data: {
      paymentStatus: PaymentStatus.PAID,
      status: OrderStatus.CONFIRMED,
      razorpayPaymentId: razorpay_payment_id,
    },
  });

  for (const item of order.items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { soldCount: { increment: item.quantity } },
    });
  }

  res.json({ success: true });
};