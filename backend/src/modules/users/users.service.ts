import { prisma } from "../../config/prisma";
import { serializePrisma } from "../../utils";

export class UsersService {
  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        addresses: true,
        savedCards: true,
        userCoupons: { include: { coupon: true } },
      },
    });
    if (!user) return null;
    return serializePrisma(user);
  }

  async updateProfile(userId: string, data: any) {
    const user = await prisma.user.update({
      where: { id: userId },
      data,
    });
    return serializePrisma(user);
  }

  async addRecentlyViewed(userId: string, productId: string) {
    await prisma.recentlyViewed.deleteMany({
      where: { userId, productId },
    });
    const item = await prisma.recentlyViewed.create({
      data: { userId, productId },
      include: { product: { include: { images: true } } },
    });
    return serializePrisma(item);
  }

  async getRecentlyViewed(userId: string) {
    const items = await prisma.recentlyViewed.findMany({
      where: { userId },
      orderBy: { viewedAt: "desc" },
      take: 10,
      include: { product: { include: { images: true } } },
    });
    return serializePrisma(items);
  }
}
