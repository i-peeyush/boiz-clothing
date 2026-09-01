import { prisma } from "../../config/prisma";

export class AdminRepository {
  async getAnalytics() {
    const totalRevenueResult = await prisma.order.aggregate({
      where: { paymentStatus: "PAID" },
      _sum: { total: true },
    });

    const totalOrders = await prisma.order.count();
    const totalUsers = await prisma.user.count();
    const totalProducts = await prisma.product.count({ where: { isActive: true } });
    const abandonedCartsCount = await prisma.abandonedCart.count({ where: { recovered: false } });

    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        items: true,
      },
    });

    const topSellingProducts = await prisma.product.findMany({
      take: 5,
      orderBy: { soldCount: "desc" },
      include: { images: true },
    });

    return {
      totalRevenue: Number(totalRevenueResult._sum.total || 0),
      totalOrders,
      totalUsers,
      totalProducts,
      abandonedCartsCount,
      recentOrders,
      topSellingProducts,
    };
  }

  async createProduct(data: any) {
    const { images = [], variants = [], categories = [], collections = [], faqs = [], ...productData } = data;

    const product = await prisma.product.create({
      data: {
        ...productData,
        images: {
          create: images.map((img: any, idx: number) => ({
            url: typeof img === "string" ? img : img.url,
            alt: img.alt || productData.name,
            sortOrder: idx,
          })),
        },
        variants: {
          create: variants.map((v: any) => ({
            size: v.size,
            color: v.color,
            colorHex: v.colorHex,
            sku: v.sku || `${productData.sku}-${v.size}-${v.color}`,
            stock: Number(v.stock || 0),
            price: v.price ? Number(v.price) : undefined,
          })),
        },
        faqs: {
          create: faqs.map((faq: any, idx: number) => ({
            question: faq.question,
            answer: faq.answer,
            sortOrder: idx,
          })),
        },
      },
    });

    if (categories.length) {
      await prisma.productCategory.createMany({
        data: categories.map((catId: string) => ({ productId: product.id, categoryId: catId })),
      });
    }

    if (collections.length) {
      await prisma.productCollection.createMany({
        data: collections.map((colId: string) => ({ productId: product.id, collectionId: colId })),
      });
    }

    return product;
  }

  async updateProduct(id: string, data: any) {
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  async deleteProduct(id: string) {
    return prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async updateOrderStatus(orderId: string, status: any, trackingNumber?: string, trackingUrl?: string) {
    return prisma.order.update({
      where: { id: orderId },
      data: {
        status,
        ...(trackingNumber ? { trackingNumber } : {}),
        ...(trackingUrl ? { trackingUrl } : {}),
      },
    });
  }

  async getAllOrders() {
    return prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        items: true,
        shippingAddress: true,
        returns: true,
      },
    });
  }

  async getInventory() {
    return prisma.productVariant.findMany({
      include: {
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            sku: true,
            price: true,
            stock: true,
            lowStockThreshold: true,
            images: { take: 1 },
          },
        },
      },
      orderBy: { stock: "asc" },
    });
  }

  async updateInventoryStock(variantId: string, stock: number) {
    const variant = await prisma.productVariant.update({
      where: { id: variantId },
      data: { stock },
      include: { product: true },
    });

    // Also update parent product total stock sum
    const allVariants = await prisma.productVariant.findMany({
      where: { productId: variant.productId },
    });
    const totalStock = allVariants.reduce((sum, v) => sum + v.stock, 0);
    await prisma.product.update({
      where: { id: variant.productId },
      data: { stock: totalStock },
    });

    return variant;
  }

  async getReturns() {
    return prisma.returnRequest.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        order: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            items: true,
          },
        },
      },
    });
  }

  async updateReturnStatus(returnId: string, status: any, notes?: string) {
    return prisma.returnRequest.update({
      where: { id: returnId },
      data: {
        status,
        ...(notes ? { notes } : {}),
      },
    });
  }

  async getReviews() {
    return prisma.review.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        product: { select: { name: true, slug: true } },
        user: { select: { firstName: true, lastName: true, email: true } },
      },
    });
  }

  async deleteReview(reviewId: string) {
    return prisma.review.delete({
      where: { id: reviewId },
    });
  }

  async getCustomers() {
    return prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        orders: { select: { id: true, total: true, status: true, createdAt: true } },
        addresses: true,
      },
    });
  }

  async getCoupons() {
    return prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async createCoupon(data: any) {
    return prisma.coupon.create({
      data: {
        code: data.code.toUpperCase(),
        type: data.type,
        value: Number(data.value),
        minOrderValue: data.minOrderValue ? Number(data.minOrderValue) : null,
        maxUses: data.maxUses ? Number(data.maxUses) : null,
        isActive: data.isActive ?? true,
        expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
      },
    });
  }

  async deleteCoupon(id: string) {
    return prisma.coupon.delete({
      where: { id },
    });
  }
}
