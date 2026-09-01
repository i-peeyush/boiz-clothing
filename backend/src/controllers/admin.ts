import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthenticatedRequest } from "../middleware/auth";
import { requireAdmin } from "../services/auth";
import { siteSettingsSchema } from "../validations";
import { PaymentStatus, OrderStatus } from "@prisma/client";
import { refundStripePayment } from "../services/stripe";
import { serializePrisma } from "../utils";

export const getAdminStats = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [
      totalRevenue,
      totalOrders,
      totalUsers,
      totalProducts,
      recentOrders,
      abandonedCarts,
      topProducts,
      ordersByDay,
    ] = await Promise.all([
      prisma.order.aggregate({
        where: { paymentStatus: PaymentStatus.PAID },
        _sum: { total: true },
      }),
      prisma.order.count(),
      prisma.user.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { user: true, items: true },
      }),
      prisma.abandonedCart.count({ where: { recovered: false } }),
      prisma.product.findMany({
        orderBy: { soldCount: "desc" },
        take: 5,
        include: { images: { take: 1 } },
      }),
      prisma.order.groupBy({
        by: ["createdAt"],
        where: { createdAt: { gte: thirtyDaysAgo } },
        _count: true,
        _sum: { total: true },
      }),
    ]);

    res.json(
      serializePrisma({
        totalRevenue: Number(totalRevenue._sum.total ?? 0),
        totalOrders,
        totalUsers,
        totalProducts,
        recentOrders,
        abandonedCarts,
        topProducts,
        ordersByDay,
      })
    );
  } catch (error) {
    console.error("Get admin stats error:", error);
    res.status(500).json({ error: "Failed to fetch admin stats" });
  }
};

export const getAllOrders = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);
    const { status, paymentStatus } = req.query;

    const orders = await prisma.order.findMany({
      where: {
        ...(status && { status: status as OrderStatus }),
        ...(paymentStatus && { paymentStatus: paymentStatus as PaymentStatus }),
      },
      include: { user: true, items: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(serializePrisma(orders));
  } catch (error) {
    console.error("Get all orders error:", error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const updateSiteSettings = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);
    const parsed = siteSettingsSchema.parse(req.body);

    const settings = await prisma.siteSettings.update({
      where: { id: "default" },
      data: parsed,
    });

    res.json(settings);
  } catch (error) {
    console.error("Update site settings error:", error);
    res.status(500).json({ error: "Failed to update site settings" });
  }
};

export const createBanner = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);
    const { title, subtitle, image, link, ctaText, location } = req.body;

    const banner = await prisma.banner.create({
      data: { title, subtitle, image, link, ctaText, location },
    });

    res.status(201).json(banner);
  } catch (error) {
    console.error("Create banner error:", error);
    res.status(500).json({ error: "Failed to create banner" });
  }
};

export const deleteBanner = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    await prisma.banner.delete({ where: { id: id as string } });
    res.status(204).send();
  } catch (error) {
    console.error("Delete banner error:", error);
    res.status(500).json({ error: "Failed to delete banner" });
  }
};

export const createCategory = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { name, slug, description, image } = req.body;

    const category = await prisma.category.create({
      data: { name, slug, description, image },
    });

    res.status(201).json(category);
  } catch (error) {
    console.error("Create category error:", error);
    res.status(500).json({ error: "Failed to create category" });
  }
};

export const deleteCategory = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    await prisma.category.delete({ where: { id: id as string } });
    res.status(204).send();
  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({ error: "Failed to delete category" });
  }
};

export const createCollection = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { name, slug, description, image, isFeatured, isLimited } = req.body;

    const collection = await prisma.collection.create({
      data: { name, slug, description, image, isFeatured, isLimited },
    });

    res.status(201).json(collection);
  } catch (error) {
    console.error("Create collection error:", error);
    res.status(500).json({ error: "Failed to create collection" });
  }
};

export const deleteCollection = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    await prisma.collection.delete({ where: { id: id as string } });
    res.status(204).send();
  } catch (error) {
    console.error("Delete collection error:", error);
    res.status(500).json({ error: "Failed to delete collection" });
  }
};

export const refundOrder = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { orderId } = req.params;
    const id = orderId as string;

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.stripePaymentId && process.env.STRIPE_SECRET_KEY) {
      await refundStripePayment(order.stripePaymentId);
    }

    const updated = await prisma.order.update({
      where: { id },
      data: {
        paymentStatus: PaymentStatus.REFUNDED,
        status: OrderStatus.CANCELLED,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Refund order error:", error);
    res.status(500).json({ error: "Failed to refund order" });
  }
};

export const getAllCustomers = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);
    const customers = await prisma.user.findMany({
      include: {
        _count: { select: { orders: true } },
        orders: {
          where: { paymentStatus: PaymentStatus.PAID },
          select: { total: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(serializePrisma(customers));
  } catch (error) {
    console.error("Get all customers error:", error);
    res.status(500).json({ error: "Failed to fetch customers" });
  }
};

export const exportOrdersCSV = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);
    const orders = await prisma.order.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    const headers = [
      "Order Number",
      "Customer",
      "Status",
      "Payment",
      "Total",
      "Date",
    ];
    const rows = orders.map((o) => [
      o.orderNumber,
      o.user?.email ?? o.guestEmail ?? "Guest",
      o.status,
      o.paymentStatus,
      Number(o.total),
      o.createdAt.toISOString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=orders.csv");
    res.send(csv);
  } catch (error) {
    console.error("Export orders CSV error:", error);
    res.status(500).json({ error: "Failed to export orders" });
  }
};

export const updateHomepageSection = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { key } = req.params;
    const keyStr = key as string;
    const { title, subtitle, content, isActive } = req.body;

    const section = await prisma.homepageSection.upsert({
      where: { key: keyStr },
      update: { title, subtitle, content, isActive },
      create: { key: keyStr, title, subtitle, content, isActive },
    });

    res.json(section);
  } catch (error) {
    console.error("Update homepage section error:", error);
    res.status(500).json({ error: "Failed to update homepage section" });
  }
};

export const addProductImage = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { productId } = req.params;
    const { url, alt } = req.body;

    const image = await prisma.productImage.create({
      data: { productId: productId as string, url, alt },
    });

    res.status(201).json(image);
  } catch (error) {
    console.error("Add product image error:", error);
    res.status(500).json({ error: "Failed to add product image" });
  }
};

export const addProductVideo = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { productId } = req.params;
    const { url } = req.body;

    const video = await prisma.productVideo.create({
      data: { productId: productId as string, url },
    });

    res.status(201).json(video);
  } catch (error) {
    console.error("Add product video error:", error);
    res.status(500).json({ error: "Failed to add product video" });
  }
};

export const getAllCoupons = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(serializePrisma(coupons));
  } catch (error) {
    console.error("Get all coupons error:", error);
    res.status(500).json({ error: "Failed to fetch coupons" });
  }
};

export const toggleCoupon = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    const { isActive } = req.body;

    const coupon = await prisma.coupon.update({
      where: { id: id as string },
      data: { isActive },
    });

    res.json(serializePrisma(coupon));
  } catch (error) {
    console.error("Toggle coupon error:", error);
    res.status(500).json({ error: "Failed to toggle coupon" });
  }
};

export const deleteCoupon = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    const coupon = await prisma.coupon.delete({ where: { id: id as string } });
    res.json(serializePrisma(coupon));
  } catch (error) {
    console.error("Delete coupon error:", error);
    res.status(500).json({ error: "Failed to delete coupon" });
  }
};

export const makeUserAdmin = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId);
    const { email } = req.body;

    const user = await prisma.user.update({
      where: { email },
      data: { role: "ADMIN" },
    });

    res.json(user);
  } catch (error) {
    console.error("Make user admin error:", error);
    res.status(500).json({ error: "Failed to make user admin" });
  }
};