import { prisma } from "../../config/prisma";

export class CartRepository {
  async getCart(userId?: string, sessionId?: string) {
    if (!userId && !sessionId) return [];

    return prisma.cartItem.findMany({
      where: userId ? { userId } : { sessionId },
      include: {
        product: {
          include: { images: true, variants: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async addItem(data: {
    userId?: string;
    sessionId?: string;
    productId: string;
    quantity: number;
    size?: string;
    color?: string;
  }) {
    const existing = await prisma.cartItem.findFirst({
      where: {
        ...(data.userId ? { userId: data.userId } : { sessionId: data.sessionId }),
        productId: data.productId,
        size: data.size,
        color: data.color,
      },
    });

    if (existing) {
      return prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + data.quantity },
      });
    }

    return prisma.cartItem.create({ data });
  }

  async updateQuantity(id: string, quantity: number) {
    if (quantity <= 0) {
      return prisma.cartItem.delete({ where: { id } });
    }
    return prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });
  }

  async removeItem(id: string) {
    return prisma.cartItem.delete({ where: { id } });
  }

  async clearCart(userId?: string, sessionId?: string) {
    if (!userId && !sessionId) return;
    return prisma.cartItem.deleteMany({
      where: userId ? { userId } : { sessionId },
    });
  }
}
