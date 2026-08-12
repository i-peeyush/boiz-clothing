"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { reviewSchema } from "@/lib/validations";

export async function createReview(data: unknown) {
  const user = await requireAuth();
  const parsed = reviewSchema.parse(data);

  const order = await prisma.order.findFirst({
    where: {
      userId: user.id,
      paymentStatus: "PAID",
      items: { some: { productId: parsed.productId } },
    },
  });

  const review = await prisma.review.upsert({
    where: {
      productId_userId: {
        productId: parsed.productId,
        userId: user.id,
      },
    },
    update: {
      rating: parsed.rating,
      title: parsed.title,
      content: parsed.content,
    },
    create: {
      ...parsed,
      userId: user.id,
      isVerified: !!order,
    },
  });

  const stats = await prisma.review.aggregate({
    where: { productId: parsed.productId },
    _avg: { rating: true },
    _count: true,
  });

  await prisma.product.update({
    where: { id: parsed.productId },
    data: {
      averageRating: stats._avg.rating ?? 0,
      reviewCount: stats._count,
    },
  });

  revalidatePath(`/products/${parsed.productId}`);
  return review;
}

export async function addToRecentlyViewed(productId: string, sessionId?: string) {
  const user = await requireAuth().catch(() => null);

  await prisma.recentlyViewed.create({
    data: {
      productId,
      userId: user?.id,
      sessionId: user ? undefined : sessionId,
    },
  });
}

export async function getRecentlyViewed(userId?: string, sessionId?: string) {
  return prisma.recentlyViewed.findMany({
    where: userId ? { userId } : { sessionId },
    include: {
      product: { include: { images: { take: 1 } } },
    },
    orderBy: { viewedAt: "desc" },
    take: 8,
    distinct: ["productId"],
  });
}

export async function getAIRecommendations(productIds: string[]) {
  if (!productIds.length) {
    return prisma.product.findMany({
      where: { isActive: true, isTrending: true },
      include: { images: { take: 1 } },
      take: 6,
    });
  }

  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    include: { collections: true, categories: true },
  });

  const collectionIds = products.flatMap((p) =>
    p.collections.map((c) => c.collectionId)
  );
  const tags = products.flatMap((p) => p.tags);

  return prisma.product.findMany({
    where: {
      isActive: true,
      id: { notIn: productIds },
      OR: [
        { collections: { some: { collectionId: { in: collectionIds } } } },
        { tags: { hasSome: tags } },
        { isTrending: true },
      ],
    },
    include: { images: { take: 1 } },
    take: 6,
  });
}

export async function getSizeRecommendation(
  productId: string,
  height?: number,
  weight?: number
) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { variants: true },
  });

  if (!product) return null;

  const sizes = [...new Set(product.variants.map((v) => v.size))];
  if (!height && !weight) return sizes[Math.floor(sizes.length / 2)];

  if (height && height < 170) return sizes[0] ?? "S";
  if (height && height > 185) return sizes[sizes.length - 1] ?? "XL";
  return sizes[Math.floor(sizes.length / 2)] ?? "M";
}
