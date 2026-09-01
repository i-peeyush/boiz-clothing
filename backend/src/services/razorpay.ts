import Razorpay from "razorpay";
import crypto from "crypto";
import { config } from "../config";

export const razorpay = config.razorpay.keyId && config.razorpay.keySecret
  ? new Razorpay({
      key_id: config.razorpay.keyId,
      key_secret: config.razorpay.keySecret,
    })
  : null;

export async function createRazorpayOrder({
  amount,
  orderId,
  orderNumber,
  email,
}: {
  amount: number;
  orderId: string;
  orderNumber: string;
  email: string;
}) {
  if (!razorpay) throw new Error("Razorpay is not configured");

  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency: "INR",
    receipt: orderNumber,
    notes: {
      orderId,
      email,
    },
  });

  return order;
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const secret = config.razorpay.keySecret;
  if (!secret) return false;

  const body = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  return expected === signature;
}