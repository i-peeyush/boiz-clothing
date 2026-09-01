import Stripe from "stripe";
import { config } from "../config";

export const stripe = config.stripe.secretKey
  ? new Stripe(config.stripe.secretKey, {
      typescript: true,
    })
  : null;

export async function createStripeCheckoutSession({
  orderId,
  orderNumber,
  items,
  total,
  email,
  successUrl,
  cancelUrl,
}: {
  orderId: string;
  orderNumber: string;
  items: { name: string; quantity: number; price: number; image?: string }[];
  total: number;
  email: string;
  successUrl: string;
  cancelUrl: string;
}) {
  if (!stripe) throw new Error("Stripe is not configured");

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : undefined,
        },
        unit_amount: Math.round(item.price * 100),
      },
    })),
    metadata: {
      orderId,
      orderNumber,
    },
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return session;
}

export async function refundStripePayment(paymentIntentId: string) {
  if (!stripe) throw new Error("Stripe is not configured");
  return stripe.refunds.create({ payment_intent: paymentIntentId });
}

export function constructStripeEvent(
  body: string,
  signature: string
): Stripe.Event {
  if (!stripe) throw new Error("Stripe is not configured");
  return stripe.webhooks.constructEvent(
    body,
    signature,
    config.stripe.webhookSecret
  );
}