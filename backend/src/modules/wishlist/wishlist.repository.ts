import { prisma } from "../../config/prisma";

export class WishlistRepository {
  async getWishlist(userId: string) {
    return prisma.wishlistItem.findMany({
      where: { userId },
      include: {
        product: {
          include: { images: true, variants: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async addItem(userId: string, productId: string) {
    return prisma.wishlistItem.upsert({
      where: { userId_productId: { userId, productId } },
      update: {},
      create: { userId, productId },
      include: { product: { include: { images: true } } },
    });
  }

  async removeItem(userId: string, productId: string) {
    return prisma.wishlistItem.deleteMany({
      where: { userId, productId },
    });
  }
}
