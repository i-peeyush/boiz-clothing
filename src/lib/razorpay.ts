import Razorpay from "razorpay";
import crypto from "crypto";

export const razorpay =
  process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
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
) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;

  const body = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  return expected === signature;
}
