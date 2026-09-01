import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthenticatedRequest } from "../middleware/auth";
import { requireAuth, getCurrentDbUser } from "../services/auth";
import { reviewSchema } from "../validations";
import { serializePrisma } from "../utils";

export const createReview = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const parsed = reviewSchema.parse(req.body);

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
        ...(parsed as any),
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

    res.status(201).json(serializePrisma(review));
  } catch (error) {
    console.error("Create review error:", error);
    res.status(500).json({ error: "Failed to create review" });
  }
};

export const addToRecentlyViewed = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await getCurrentDbUser(req.userId || "");
    const { productId } = req.body;
    const { sessionId } = req.body;

    await prisma.recentlyViewed.create({
      data: {
        productId,
        userId: user?.id,
        sessionId: user ? undefined : sessionId,
      },
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Add to recently viewed error:", error);
    res.status(500).json({ error: "Failed to add to recently viewed" });
  }
};

export const getRecentlyViewed = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await getCurrentDbUser(req.userId || "");
    const { sessionId } = req.query;

    const recentlyViewed = await prisma.recentlyViewed.findMany({
      where: user ? { userId: user.id } : { sessionId: sessionId as string },
      include: {
        product: { include: { images: { take: 1 } } },
      },
      orderBy: { viewedAt: "desc" },
      take: 8,
      distinct: ["productId"],
    });

    res.json(serializePrisma(recentlyViewed));
  } catch (error) {
    console.error("Get recently viewed error:", error);
    res.status(500).json({ error: "Failed to fetch recently viewed" });
  }
};

export const getAIRecommendations = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { productIds } = req.body;

    if (!productIds || !productIds.length) {
      const products = await prisma.product.findMany({
        where: { isActive: true, isTrending: true },
        include: { images: { take: 1 } },
        take: 6,
      });
      return res.json(serializePrisma(products));
    }

    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      include: { collections: true, categories: true },
    });

    const collectionIds = products.flatMap((p) =>
      p.collections.map((c) => c.collectionId)
    );
    const tags = products.flatMap((p) => p.tags);

    const recommendations = await prisma.product.findMany({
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

    res.json(serializePrisma(recommendations));
  } catch (error) {
    console.error("Get AI recommendations error:", error);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
};

export const getSizeRecommendation = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { productId } = req.params;
    const { height, weight } = req.query;

    const product = await prisma.product.findUnique({
      where: { id: productId as string },
      include: { variants: true },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const sizes = [...new Set(((product as any).variants || []).map((v: any) => v.size))];
    if (!height && !weight) {
      return res.json({ size: sizes[Math.floor(sizes.length / 2)] || "M" });
    }

    const h = height ? parseInt(height as string) : 0;
    const w = weight ? parseInt(weight as string) : 0;

    let recommendedSize = "M";
    if (h && h < 170) recommendedSize = (sizes[0] as string) ?? "S";
    else if (h && h > 185) recommendedSize = (sizes[sizes.length - 1] as string) ?? "XL";
    else recommendedSize = (sizes[Math.floor(sizes.length / 2)] as string) ?? "M";

    res.json({ size: recommendedSize });
  } catch (error) {
    console.error("Get size recommendation error:", error);
    res.status(500).json({ error: "Failed to get size recommendation" });
  }
};