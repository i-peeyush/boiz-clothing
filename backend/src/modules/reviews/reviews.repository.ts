import { prisma } from "../../config/prisma";

export class ReviewsRepository {
  async findByProductId(productId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      prisma.review.findMany({
        where: { productId },
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { firstName: true, lastName: true, imageUrl: true } } },
      }),
      prisma.review.count({ where: { productId } }),
    ]);
    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async createReview(data: {
    productId: string;
    userId: string;
    rating: number;
    title?: string;
    content: string;
    images?: string[];
    videoUrl?: string;
  }) {
    const isVerified = Boolean(
      await prisma.orderItem.findFirst({
        where: { productId: data.productId, order: { userId: data.userId, paymentStatus: "PAID" } },
      })
    );

    const review = await prisma.review.create({
      data: { ...data, isVerified },
    });

    const stats = await prisma.review.aggregate({
      where: { productId: data.productId },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await prisma.product.update({
      where: { id: data.productId },
      data: {
        averageRating: stats._avg.rating || 0,
        reviewCount: stats._count.rating || 0,
      },
    });

    return review;
  }

  async markHelpful(reviewId: string) {
    return prisma.review.update({
      where: { id: reviewId },
      data: { helpfulCount: { increment: 1 } },
    });
  }
}
