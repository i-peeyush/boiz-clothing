"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { checkoutSchema, couponSchema } from "@/lib/validations";
import { getCurrentDbUser, requireAuth } from "@/lib/auth";
import {
  calculateDiscount,
  estimateDelivery,
  generateOrderNumber,
  absoluteUrl,
  serializePrisma,
} from "@/lib/utils";
import { createStripeCheckoutSession } from "@/lib/stripe";
import { createRazorpayOrder } from "@/lib/razorpay";
import { PaymentProvider, PaymentStatus, OrderStatus } from "@prisma/client";

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 99;

export async function validateCoupon(code: string, subtotal: number) {
  const coupon = await prisma.coupon.findUnique({
    where: { code: code.toUpperCase() },
  });

  if (!coupon || !coupon.isActive) {
    return { valid: false, message: "Invalid coupon code" };
  }

  if (coupon.expiresAt && coupon.expiresAt < new Date()) {
    return { valid: false, message: "Coupon has expired" };
  }

  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
    return { valid: false, message: "Coupon usage limit reached" };
  }

  if (coupon.minOrderValue && subtotal < Number(coupon.minOrderValue)) {
    return {
      valid: false,
      message: `Minimum order value is ₹${coupon.minOrderValue}`,
    };
  }

  const discount = calculateDiscount(
    subtotal,
    coupon.type,
    Number(coupon.value)
  );

  return { valid: true, coupon: serializePrisma(coupon), discount };
}

export async function createOrder(
  items: {
    productId: string;
    name: string;
    sku: string;
    price: number;
    quantity: number;
    size?: string;
    color?: string;
    image?: string;
  }[],
  checkoutData: unknown
) {
  const parsed = checkoutSchema.parse(checkoutData);
  const user = await getCurrentDbUser();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  let discount = 0;
  let couponId: string | undefined;

  if (parsed.couponCode) {
    const couponResult = await validateCoupon(parsed.couponCode, subtotal);
    if (couponResult.valid && couponResult.discount) {
      discount = couponResult.discount;
      couponId = couponResult.coupon?.id;
    }
  }

  const shippingCost = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal - discount + shippingCost;

  const orderNumber = generateOrderNumber();

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId: user?.id,
      guestEmail: user ? undefined : parsed.email,
      status: OrderStatus.PENDING,
      paymentStatus: PaymentStatus.PENDING,
      paymentProvider: parsed.paymentProvider as PaymentProvider,
      subtotal,
      discount,
      shippingCost,
      total,
      couponId,
      couponCode: parsed.couponCode,
      estimatedDelivery: estimateDelivery(),
      shippingAddressSnapshot: {
        fullName: parsed.fullName,
        phone: parsed.phone,
        line1: parsed.line1,
        line2: parsed.line2,
        city: parsed.city,
        state: parsed.state,
        postalCode: parsed.postalCode,
        country: parsed.country,
      },
      items: {
        create: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          sku: item.sku,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
          image: item.image,
        })),
      },
    },
    include: { items: true },
  });

  if (parsed.saveAddress && user) {
    await prisma.address.create({
      data: {
        userId: user.id,
        label: "Checkout",
        fullName: parsed.fullName,
        phone: parsed.phone,
        line1: parsed.line1,
        line2: parsed.line2,
        city: parsed.city,
        state: parsed.state,
        postalCode: parsed.postalCode,
        country: parsed.country,
      },
    });
  }

  for (const item of items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } },
    });
  }

  if (parsed.paymentProvider === "STRIPE") {
    const session = await createStripeCheckoutSession({
      orderId: order.id,
      orderNumber: order.orderNumber,
      items: items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        image: i.image,
      })),
      total: Number(total),
      email: parsed.email,
      successUrl: absoluteUrl(`/checkout/success?order=${order.orderNumber}`),
      cancelUrl: absoluteUrl(`/checkout?cancelled=true`),
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripePaymentId: session.id },
    });

    return { order: serializePrisma(order), checkoutUrl: session.url };
  }

  const razorpayOrder = await createRazorpayOrder({
    amount: Number(total),
    orderId: order.id,
    orderNumber: order.orderNumber,
    email: parsed.email,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { razorpayOrderId: razorpayOrder.id },
  });

  return {
    order: serializePrisma(order),
    razorpay: {
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    },
  };
}

export async function getOrders(userId?: string) {
  const user = userId ? { id: userId } : await requireAuth();
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  return serializePrisma(orders);
}

export async function getOrderByNumber(orderNumber: string) {
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: {
      items: { include: { product: { include: { images: { take: 1 } } } } },
      user: true,
    },
  });
  return serializePrisma(order);
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
) {
  const { requireAdmin } = await import("@/lib/auth");
  await requireAdmin();

  const order = await prisma.order.update({
    where: { id: orderId },
    data: { status },
  });

  revalidatePath("/admin/orders");
  return serializePrisma(order);
}

export async function cancelOrder(orderId: string) {
  const user = await requireAuth();
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: user.id },
  });

  if (!order) throw new Error("Order not found");
  if (order.status !== OrderStatus.PENDING && order.status !== OrderStatus.CONFIRMED) {
    throw new Error("Order cannot be cancelled");
  }

  const updatedOrder = await prisma.order.update({
    where: { id: orderId },
    data: { status: OrderStatus.CANCELLED },
  });
  return serializePrisma(updatedOrder);
}

export async function createCoupon(data: unknown) {
  const { requireAdmin } = await import("@/lib/auth");
  await requireAdmin();
  const parsed = couponSchema.parse(data);

  const coupon = await prisma.coupon.create({
    data: {
      ...parsed,
      code: parsed.code.toUpperCase(),
      startsAt: parsed.startsAt ? new Date(parsed.startsAt) : undefined,
      expiresAt: parsed.expiresAt ? new Date(parsed.expiresAt) : undefined,
    },
  });
  return serializePrisma(coupon);
}

export async function subscribeNewsletter(email: string) {
  return prisma.newsletterSubscriber.upsert({
    where: { email },
    update: { isActive: true },
    create: { email },
  });
}

export async function trackAbandonedCart(
  items: unknown[],
  total: number,
  email?: string,
  sessionId?: string
) {
  const user = await getCurrentDbUser();

  const cart = await prisma.abandonedCart.create({
    data: {
      userId: user?.id,
      sessionId,
      email,
      items: items as object,
      total,
    },
  });
  return serializePrisma(cart);
}

export async function createReturnRequest(
  orderId: string,
  reason: string,
  type = "RETURN"
) {
  const user = await requireAuth();
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: user.id },
  });

  if (!order) throw new Error("Order not found");

  return prisma.returnRequest.create({
    data: { orderId, reason, type },
  });
}
