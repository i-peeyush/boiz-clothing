import { Resend } from "resend";
import { config } from "../config";

const resend = config.resend.apiKey ? new Resend(config.resend.apiKey) : null;

export async function sendOrderConfirmationEmail({
  email,
  orderNumber,
  total,
  items,
}: {
  email: string;
  orderNumber: string;
  total: number;
  items: { name: string; quantity: number; price: number }[];
}) {
  if (!resend) {
    console.warn("Resend not configured, skipping email");
    return;
  }

  const itemsHtml = items
    .map(
      (item) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e5e5;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e5e5; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e5e5; text-align: right;">₹${item.price.toFixed(2)}</td>
    </tr>
  `
    )
    .join("");

  await resend.emails.send({
    from: "BOIZ Clothing <orders@boizclothing.com>",
    to: email,
    subject: `Order Confirmation - ${orderNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2563eb;">Order Confirmed</h1>
        <p>Thank you for your order! Your order number is <strong>${orderNumber}</strong>.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <thead>
            <tr style="background: #f5f5f5;">
              <th style="padding: 12px; text-align: left;">Item</th>
              <th style="padding: 12px; text-align: center;">Qty</th>
              <th style="padding: 12px; text-align: right;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        <p style="text-align: right; font-size: 18px; font-weight: bold;">Total: ₹${total.toFixed(2)}</p>
        <p>We'll notify you when your order ships.</p>
      </div>
    `,
  });
}

export async function sendShippingConfirmationEmail({
  email,
  orderNumber,
  trackingNumber,
  trackingUrl,
}: {
  email: string;
  orderNumber: string;
  trackingNumber: string;
  trackingUrl: string;
}) {
  if (!resend) {
    console.warn("Resend not configured, skipping email");
    return;
  }

  await resend.emails.send({
    from: "BOIZ Clothing <shipping@boizclothing.com>",
    to: email,
    subject: `Your Order ${orderNumber} Has Shipped!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2563eb;">Your Order Has Shipped</h1>
        <p>Your order <strong>${orderNumber}</strong> is on its way!</p>
        <p>Tracking Number: <strong>${trackingNumber}</strong></p>
        <p><a href="${trackingUrl}" style="color: #2563eb;">Track Your Order</a></p>
        <p>Estimated delivery: 3-5 business days</p>
      </div>
    `,
  });
}

export async function sendNewsletterWelcomeEmail(email: string) {
  if (!resend) {
    console.warn("Resend not configured, skipping email");
    return;
  }

  await resend.emails.send({
    from: "BOIZ Clothing <newsletter@boizclothing.com>",
    to: email,
    subject: "Welcome to BOIZ Clothing!",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2563eb;">Welcome to BOIZ!</h1>
        <p>Thanks for subscribing to our newsletter. You'll be the first to know about new drops, exclusive offers, and more.</p>
        <p style="text-align: center; margin: 30px 0;">
          <a href="${config.app.url}/shop" style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">Shop Now</a>
        </p>
      </div>
    `,
  });
}