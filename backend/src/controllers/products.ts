import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthenticatedRequest } from "../middleware/auth";
import { requireAdmin, getCurrentDbUser } from "../services/auth";
import { productSchema, productFiltersSchema } from "../validations";
import { serializePrisma, slugify } from "../utils";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_COLLECTIONS } from "../data/mockData";

export const getProducts = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const filters = productFiltersSchema.parse(req.query);

    const where: Record<string, any> = { isActive: true };

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: "insensitive" } },
        { description: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    if (filters.category) {
      where.categories = {
        some: {
          category: {
            slug: filters.category,
          },
        },
      };
    }

    if (filters.collection) {
      where.collections = {
        some: {
          collection: {
            slug: filters.collection,
          },
        },
      };
    }

    if (filters.featured) where.isFeatured = true;
    if (filters.trending) where.isTrending = true;
    if (filters.bestSeller) where.isBestSeller = true;
    if (filters.newDrop) where.isNewDrop = true;

    if (filters.minPrice || filters.maxPrice) {
      where.price = {};
      if (filters.minPrice) where.price.gte = filters.minPrice;
      if (filters.maxPrice) where.price.lte = filters.maxPrice;
    }

    let orderBy: Record<string, string> = { createdAt: "desc" };

    switch (filters.sort) {
      case "price_asc":
        orderBy = { price: "asc" };
        break;
      case "price_desc":
        orderBy = { price: "desc" };
        break;
      case "popular":
        orderBy = { soldCount: "desc" };
        break;
      case "rating":
        orderBy = { averageRating: "desc" };
        break;
      case "newest":
      default:
        orderBy = { createdAt: "desc" };
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = filters.limit || parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          images: { orderBy: { sortOrder: "asc" }, take: 1 },
          categories: { include: { category: true } },
          collections: { include: { collection: true } },
          variants: true,
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      data: serializePrisma(products),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.warn("Prisma query fallback to mock data:", (error as Error)?.message);
    res.json({
      data: MOCK_PRODUCTS,
      pagination: { page: 1, limit: 20, total: MOCK_PRODUCTS.length, totalPages: 1 },
    });
  }
};

export const getProductBySlug = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findUnique({
      where: { slug: slug as string },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        videos: { orderBy: { sortOrder: "asc" } },
        variants: true,
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        faqs: { orderBy: { sortOrder: "asc" } },
        reviews: {
          include: {
            user: {
              select: { firstName: true, lastName: true, imageUrl: true },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(serializePrisma(product));
  } catch (error) {
    console.error("Get product error:", error);
    res.status(500).json({ error: "Failed to fetch product" });
  }
};

export const getProductById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id: id as string },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        videos: { orderBy: { sortOrder: "asc" } },
        variants: true,
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        faqs: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(serializePrisma(product));
  } catch (error) {
    console.error("Get product error:", error);
    res.status(500).json({ error: "Failed to fetch product" });
  }
};

export const createProduct = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const parsed = productSchema.parse(req.body);
    const { categoryIds, collectionIds, ...productData } = parsed;

    const product = await prisma.product.create({
      data: {
        ...(productData as any),
        slug: productData.slug || slugify(productData.name),
        features: productData.features ?? [],
        tags: productData.tags ?? [],
        categories: categoryIds && categoryIds.length > 0
          ? {
              create: categoryIds.map((categoryId) => ({ categoryId })),
            }
          : undefined,
        collections: collectionIds && collectionIds.length > 0
          ? {
              create: collectionIds.map((collectionId) => ({
                collectionId,
              })),
            }
          : undefined,
      },
    });

    res.status(201).json(serializePrisma(product));
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
};

export const updateProduct = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    const productId = id as string;
    const parsed = productSchema.partial().parse(req.body);

    const { categoryIds, collectionIds, ...productData } = parsed;

    const product = await prisma.product.update({
      where: { id: productId },
      data: productData as any,
    });

    if (categoryIds) {
      await prisma.productCategory.deleteMany({ where: { productId: productId as any } });
      await prisma.productCategory.createMany({
        data: categoryIds.map((categoryId) => ({ productId, categoryId })),
      });
    }

    if (collectionIds) {
      await prisma.productCollection.deleteMany({ where: { productId: productId as any } });
      await prisma.productCollection.createMany({
        data: collectionIds.map((collectionId) => ({
          productId,
          collectionId,
        })),
      });
    }

    res.json(serializePrisma(product));
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ error: "Failed to update product" });
  }
};

export const deleteProduct = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    await prisma.product.delete({ where: { id: id as string } });
    res.status(204).send();
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ error: "Failed to delete product" });
  }
};

export const updateInventory = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    const { stock } = req.body;

    const product = await prisma.product.update({
      where: { id: id as string },
      data: { stock },
    });

    res.json(serializePrisma(product));
  } catch (error) {
    console.error("Update inventory error:", error);
    res.status(500).json({ error: "Failed to update inventory" });
  }
};

export const getCategories = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: { children: true },
    });
    res.json(serializePrisma(categories));
  } catch (error) {
    console.warn("Get categories DB fallback:", (error as Error)?.message);
    res.json(MOCK_CATEGORIES);
  }
};

export const getCollections = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const collections = await prisma.collection.findMany({
      orderBy: { sortOrder: "asc" },
    });
    res.json(serializePrisma(collections));
  } catch (error) {
    console.warn("Get collections DB fallback:", (error as Error)?.message);
    res.json(MOCK_COLLECTIONS);
  }
};

export const searchProducts = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== "string" || !q.trim()) {
      return res.json([]);
    }

    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
          { tags: { has: q.toLowerCase() } },
        ],
      },
      include: { images: { take: 1 } },
      take: 10,
    });

    res.json(serializePrisma(products));
  } catch (error) {
    console.error("Search products error:", error);
    res.status(500).json({ error: "Failed to search products" });
  }
};

export const getRelatedProducts = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { id } = req.params;
    const productId = id as string;
    const limit = parseInt(req.query.limit as string) || 4;

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { collections: true },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const collectionIds = (product as any).collections?.map((c: any) => c.collectionId) || [];

    const related = await prisma.product.findMany({
      where: {
        isActive: true,
        id: { not: productId as any },
        OR: [
          { collections: { some: { collectionId: { in: collectionIds } } } },
        ],
      },
      include: { images: { take: 1 } },
      take: limit,
    });

    res.json(serializePrisma(related));
  } catch (error) {
    console.error("Get related products error:", error);
    res.status(500).json({ error: "Failed to fetch related products" });
  }
};

export const syncProductImages = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    await requireAdmin(req.userId || "");
    const { id } = req.params;
    const productId = id as string;
    const { urls } = req.body;

    await prisma.productImage.deleteMany({ where: { productId: productId as any } });

    if (urls.length > 0) {
      await prisma.productImage.createMany({
        data: urls.map((url: string, i: number) => ({
          productId: id,
          url,
          sortOrder: i,
        })),
      });
    }

    res.json({ success: true });
  } catch (error) {
    console.error("Sync product images error:", error);
    res.status(500).json({ error: "Failed to sync images" });
  }
};

export const getHomepageData = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const [
      settings,
      banners,
      trending,
      bestSellers,
      newDrops,
      featured,
      collections,
      sections,
    ] = await Promise.all([
      prisma.siteSettings.upsert({
        where: { id: "default" },
        update: {},
        create: {},
      }),
      prisma.banner.findMany({
        where: { isActive: true, location: "homepage" },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.product.findMany({
        where: { isActive: true, isTrending: true },
        include: { images: { take: 1 } },
        take: 8,
      }),
      prisma.product.findMany({
        where: { isActive: true, isBestSeller: true },
        include: { images: { take: 1 } },
        take: 8,
      }),
      prisma.product.findMany({
        where: { isActive: true, isNewDrop: true },
        include: { images: { take: 1 } },
        take: 8,
      }),
      prisma.product.findMany({
        where: { isActive: true, isFeatured: true },
        include: { images: { take: 1 } },
        take: 8,
      }),
      prisma.collection.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.homepageSection.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
    ]);

    res.json(
      serializePrisma({
        settings,
        banners,
        trending,
        bestSellers,
        newDrops,
        featured,
        collections,
        sections,
      })
    );
  } catch (error) {
    console.warn("Get homepage data DB fallback:", (error as Error)?.message);
    res.json({
      settings: {
        siteName: "BOIZ Clothing",
        tagline: "Find Your Tribe.",
        heroTitle: "FIND YOUR TRIBE",
        heroSubtitle: "Bold streetwear drops for the culture. Limited editions. Premium fits.",
        heroCtaText: "SHOP NOW →",
        heroCtaLink: "/shop",
      },
      banners: [],
      trending: MOCK_PRODUCTS,
      bestSellers: MOCK_PRODUCTS,
      newDrops: MOCK_PRODUCTS,
      featured: MOCK_PRODUCTS,
      collections: MOCK_COLLECTIONS,
      sections: [],
    });
  }
};