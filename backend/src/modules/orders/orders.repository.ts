import { prisma } from "../../config/prisma";
import { generateOrderNumber, estimateDelivery } from "../../utils";

export class OrdersRepository {
  async createOrder(data: {
    userId?: string;
    guestEmail?: string;
    items: Array<{
      productId: string;
      name: string;
      sku: string;
      price: number;
      quantity: number;
      size?: string;
      color?: string;
      image?: string;
    }>;
    shippingAddressId?: string;
    shippingAddressSnapshot?: any;
    couponCode?: string;
    discount?: number;
    shippingCost?: number;
    tax?: number;
    subtotal: number;
    total: number;
    paymentProvider?: "STRIPE" | "RAZORPAY";
  }) {
    const orderNumber = generateOrderNumber();
    const estimatedDelivery = estimateDelivery(5);

    let couponId: string | undefined;
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: data.couponCode.toUpperCase() },
      });
      if (coupon) {
        couponId = coupon.id;
        await prisma.coupon.update({
          where: { id: coupon.id },
          data: { usedCount: { increment: 1 } },
        });
      }
    }

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: data.userId,
        guestEmail: data.guestEmail,
        status: "PENDING",
        paymentStatus: "PENDING",
        paymentProvider: data.paymentProvider,
        subtotal: data.subtotal,
        discount: data.discount || 0,
        shippingCost: data.shippingCost || 0,
        tax: data.tax || 0,
        total: data.total,
        couponId,
        couponCode: data.couponCode,
        shippingAddressId: data.shippingAddressId,
        shippingAddressSnapshot: data.shippingAddressSnapshot,
        estimatedDelivery,
        items: {
          create: data.items.map((item) => ({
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
      include: {
        items: true,
        shippingAddress: true,
      },
    });

    if (data.userId) {
      const pointsEarned = Math.floor(data.total / 10);
      await prisma.user.update({
        where: { id: data.userId },
        data: { loyaltyPoints: { increment: pointsEarned } },
      });
    }

    return order;
  }

  async findByUserId(userId: string) {
    return prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        items: { include: { product: { select: { slug: true, images: true } } } },
        shippingAddress: true,
        returns: true,
      },
    });
  }

  async findByOrderNumber(orderNumber: string) {
    return prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: { include: { product: true } },
        shippingAddress: true,
        returns: true,
      },
    });
  }

  async updatePaymentStatus(
    orderId: string,
    status: "PAID" | "FAILED" | "REFUNDED",
    paymentIdDetails?: { stripePaymentId?: string; razorpayPaymentId?: string; razorpayOrderId?: string }
  ) {
    return prisma.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: status,
        status: status === "PAID" ? "CONFIRMED" : undefined,
        ...paymentIdDetails,
      },
    });
  }

  async createReturnRequest(orderId: string, reason: string, notes?: string) {
    return prisma.returnRequest.create({
      data: {
        orderId,
        reason,
        notes,
        status: "REQUESTED",
      },
    });
  }
}
