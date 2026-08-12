"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { siteSettingsSchema } from "@/lib/validations";
import { PaymentStatus, OrderStatus } from "@prisma/client";
import { refundStripePayment } from "@/lib/stripe";
import { serializePrisma } from "@/lib/utils";

export async function getAdminStats() {
  await requireAdmin();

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

  return serializePrisma({
    totalRevenue: Number(totalRevenue._sum.total ?? 0),
    totalOrders,
    totalUsers,
    totalProducts,
    recentOrders,
    abandonedCarts,
    topProducts,
    ordersByDay,
  });
}

export async function getAllOrders(filters?: {
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
}) {
  await requireAdmin();
  const orders = await prisma.order.findMany({
    where: {
      ...(filters?.status && { status: filters.status }),
      ...(filters?.paymentStatus && { paymentStatus: filters.paymentStatus }),
    },
    include: { user: true, items: true },
    orderBy: { createdAt: "desc" },
  });
  return serializePrisma(orders);
}

export async function updateSiteSettings(data: unknown) {
  await requireAdmin();
  const parsed = siteSettingsSchema.parse(data);

  const settings = await prisma.siteSettings.update({
    where: { id: "default" },
    data: parsed,
  });

  revalidatePath("/");
  revalidatePath("/admin/settings");
  return settings;
}

export async function createBanner(data: {
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  ctaText?: string;
  location?: string;
}) {
  await requireAdmin();
  const banner = await prisma.banner.create({ data });
  revalidatePath("/");
  revalidatePath("/admin/banners");
  return banner;
}

export async function deleteBanner(id: string) {
  await requireAdmin();
  await prisma.banner.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/banners");
}

export async function createCategory(data: {
  name: string;
  slug: string;
  description?: string;
  image?: string;
}) {
  await requireAdmin();
  const category = await prisma.category.create({ data });
  revalidatePath("/shop");
  revalidatePath("/admin/categories");
  return category;
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  await prisma.category.delete({ where: { id } });
  revalidatePath("/shop");
  revalidatePath("/admin/categories");
}

export async function createCollection(data: {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isFeatured?: boolean;
  isLimited?: boolean;
}) {
  await requireAdmin();
  const collection = await prisma.collection.create({ data });
  revalidatePath("/");
  revalidatePath("/admin/collections");
  return collection;
}

export async function deleteCollection(id: string) {
  await requireAdmin();
  await prisma.collection.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/collections");
}

export async function refundOrder(orderId: string) {
  await requireAdmin();

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new Error("Order not found");

  if (order.stripePaymentId && process.env.STRIPE_SECRET_KEY) {
    await refundStripePayment(order.stripePaymentId);
  }

  const updated = await prisma.order.update({
    where: { id: orderId },
    data: {
      paymentStatus: PaymentStatus.REFUNDED,
      status: OrderStatus.CANCELLED,
    },
  });

  revalidatePath("/admin/orders");
  return updated;
}

export async function getAllCustomers() {
  await requireAdmin();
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
  return serializePrisma(customers);
}

export async function exportOrdersCSV() {
  await requireAdmin();
  const orders = await getAllOrders();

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

  return [headers, ...rows].map((row) => row.join(",")).join("\n");
}

export async function updateHomepageSection(
  key: string,
  data: { title?: string; subtitle?: string; content?: object; isActive?: boolean }
) {
  await requireAdmin();
  const section = await prisma.homepageSection.upsert({
    where: { key },
    update: data,
    create: { key, ...data },
  });
  revalidatePath("/");
  return section;
}

export async function addProductImage(productId: string, url: string, alt?: string) {
  await requireAdmin();
  return prisma.productImage.create({
    data: { productId, url, alt },
  });
}

export async function addProductVideo(productId: string, url: string) {
  await requireAdmin();
  return prisma.productVideo.create({
    data: { productId, url },
  });
}

export async function getAllCoupons() {
  await requireAdmin();
  const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
  return serializePrisma(coupons);
}

export async function toggleCoupon(id: string, isActive: boolean) {
  await requireAdmin();
  const coupon = await prisma.coupon.update({ where: { id }, data: { isActive } });
  return serializePrisma(coupon);
}

export async function deleteCoupon(id: string) {
  await requireAdmin();
  const coupon = await prisma.coupon.delete({ where: { id } });
  return serializePrisma(coupon);
}

export async function makeUserAdmin(email: string) {
  await requireAdmin();
  return prisma.user.update({
    where: { email },
    data: { role: "ADMIN" },
  });
}
