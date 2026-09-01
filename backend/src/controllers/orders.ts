import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthenticatedRequest } from "../middleware/auth";
import { requireAuth, requireAdmin, getCurrentDbUser } from "../services/auth";
import { checkoutSchema, createOrderSchema, updateOrderStatusSchema } from "../validations";
import {
  calculateDiscount,
  estimateDelivery,
  generateOrderNumber,
  absoluteUrl,
  serializePrisma,
  formatPrice,
} from "../utils";
import { createStripeCheckoutSession } from "../services/stripe";
import { createRazorpayOrder } from "../services/razorpay";
import { sendOrderConfirmationEmail } from "../services/email";
import { PaymentProvider, PaymentStatus, OrderStatus } from "@prisma/client";

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 99;

export const validateCoupon = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { code, subtotal } = req.body;

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon || !coupon.isActive) {
      return res.json({ valid: false, message: "Invalid coupon code" });
    }

    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return res.json({ valid: false, message: "Coupon has expired" });
    }

    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return res.json({ valid: false, message: "Coupon usage limit reached" });
    }

    if (coupon.minOrderValue && subtotal < Number(coupon.minOrderValue)) {
      return res.json({
        valid: false,
        message: `Minimum order value is ₹${coupon.minOrderValue}`,
      });
    }

    const discount = calculateDiscount(
      subtotal,
      coupon.type as "PERCENTAGE" | "FIXED",
      Number(coupon.value)
    );

    res.json({ valid: true, coupon: serializePrisma(coupon), discount });
  } catch (error) {
    console.error("Validate coupon error:", error);
    res.status(500).json({ error: "Failed to validate coupon" });
  }
};

export const createOrder = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { items, checkoutData } = createOrderSchema.parse(req.body);
    const user = await getCurrentDbUser(req.userId!);

    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    let discount = 0;
    let couponId: string | undefined;

    if (checkoutData.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: checkoutData.couponCode.toUpperCase() },
      });

      if (coupon && coupon.isActive) {
        if (!coupon.expiresAt || coupon.expiresAt >= new Date()) {
          if (!coupon.maxUses || coupon.usedCount < coupon.maxUses) {
            if (!coupon.minOrderValue || subtotal >= Number(coupon.minOrderValue)) {
              discount = calculateDiscount(
                subtotal,
                coupon.type as "PERCENTAGE" | "FIXED",
                Number(coupon.value)
              );
              couponId = coupon.id;
            }
          }
        }
      }
    }

    const shippingCost = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal - discount + shippingCost;

    const orderNumber = generateOrderNumber();

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user?.id,
        guestEmail: user ? undefined : checkoutData.email,
        status: OrderStatus.PENDING,
        paymentStatus: PaymentStatus.PENDING,
        paymentProvider: checkoutData.paymentProvider as PaymentProvider,
        subtotal,
        discount,
        shippingCost,
        total,
        couponId,
        couponCode: checkoutData.couponCode,
        estimatedDelivery: estimateDelivery(),
        shippingAddressSnapshot: {
          fullName: checkoutData.fullName,
          phone: checkoutData.phone,
          line1: checkoutData.line1,
          line2: checkoutData.line2,
          city: checkoutData.city,
          state: checkoutData.state,
          postalCode: checkoutData.postalCode,
          country: checkoutData.country,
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

    if (checkoutData.saveAddress && user) {
      await prisma.address.create({
        data: {
          userId: user.id,
          label: "Checkout",
          fullName: checkoutData.fullName,
          phone: checkoutData.phone,
          line1: checkoutData.line1,
          line2: checkoutData.line2,
          city: checkoutData.city,
          state: checkoutData.state,
          postalCode: checkoutData.postalCode,
          country: checkoutData.country,
        },
      });
    }

    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    if (checkoutData.paymentProvider === "STRIPE") {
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
        email: checkoutData.email,
        successUrl: absoluteUrl(`/checkout/success?order=${order.orderNumber}`),
        cancelUrl: absoluteUrl(`/checkout?cancelled=true`),
      });

      await prisma.order.update({
        where: { id: order.id },
        data: { stripePaymentId: session.id },
      });

      return res.json({
        order: serializePrisma(order),
        checkoutUrl: session.url,
      });
    }

    const razorpayOrder = await createRazorpayOrder({
      amount: Number(total),
      orderId: order.id,
      orderNumber: order.orderNumber,
      email: checkoutData.email,
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { razorpayOrderId: razorpayOrder.id },
    });

    res.json({
      order: serializePrisma(order),
      razorpay: {
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        key: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
};

export const getOrders = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId);
    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(serializePrisma(orders));
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const getOrderByNumber = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { orderNumber } = req.params;
    const order = await prisma.order.findUnique({
      where: { orderNumber: orderNumber as string },
      include: {
        items: { include: { product: { include: { images: { take: 1 } } } } },
        user: true,
      },
    });

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(serializePrisma(order));
  } catch (error) {
    console.error("Get order error:", error);
    res.status(500).json({ error: "Failed to fetch order" });
  }
};

export const updateOrderStatus = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { orderId } = req.params;
    const { status } = updateOrderStatusSchema.parse(req.body);

    const order = await prisma.order.update({
      where: { id: orderId as string },
      data: { status },
    });

    res.json(serializePrisma(order));
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ error: "Failed to update order status" });
  }
};

export const cancelOrder = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const { orderId } = req.params;

    const order = await prisma.order.findFirst({
      where: { id: orderId as string, userId: user.id },
    });

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (
      order.status !== OrderStatus.PENDING &&
      order.status !== OrderStatus.CONFIRMED
    ) {
      return res.status(400).json({ error: "Order cannot be cancelled" });
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId as string },
      data: { status: OrderStatus.CANCELLED },
    });

    res.json(serializePrisma(updatedOrder));
  } catch (error) {
    console.error("Cancel order error:", error);
    res.status(500).json({ error: "Failed to cancel order" });
  }
};

export const createCoupon = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { couponSchema } = await import("../validations");
    const parsed = couponSchema.parse(req.body);

    const coupon = await prisma.coupon.create({
      data: {
        ...(parsed as any),
        code: parsed.code.toUpperCase(),
        startsAt: parsed.startsAt ? new Date(parsed.startsAt) : undefined,
        expiresAt: parsed.expiresAt ? new Date(parsed.expiresAt) : undefined,
      },
    });

    res.status(201).json(serializePrisma(coupon));
  } catch (error) {
    console.error("Create coupon error:", error);
    res.status(500).json({ error: "Failed to create coupon" });
  }
};

export const subscribeNewsletter = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { email } = req.body;

    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { isActive: true },
      create: { email },
    });

    await import("../services/email").then(({ sendNewsletterWelcomeEmail }) =>
      sendNewsletterWelcomeEmail(email).catch(console.error)
    );

    res.json(subscriber);
  } catch (error) {
    console.error("Subscribe newsletter error:", error);
    res.status(500).json({ error: "Failed to subscribe" });
  }
};

export const trackAbandonedCart = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { items, total, email, sessionId } = req.body;
    const user = await getCurrentDbUser(req.userId!);

    const cart = await prisma.abandonedCart.create({
      data: {
        userId: user?.id,
        sessionId,
        email,
        items: items as any,
        total,
      },
    });

    res.json(serializePrisma(cart));
  } catch (error) {
    console.error("Track abandoned cart error:", error);
    res.status(500).json({ error: "Failed to track cart" });
  }
};

export const createReturnRequest = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const { orderId, reason, type = "RETURN" } = req.body;

    const order = await prisma.order.findFirst({
      where: { id: orderId, userId: user.id },
    });

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    const returnRequest = await prisma.returnRequest.create({
      data: { orderId, reason, type },
    });

    res.json(serializePrisma(returnRequest));
  } catch (error) {
    console.error("Create return request error:", error);
    res.status(500).json({ error: "Failed to create return request" });
  }
};