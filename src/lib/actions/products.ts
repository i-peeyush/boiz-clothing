"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validations";
import { requireAdmin } from "@/lib/auth";
import { slugify, serializePrisma } from "@/lib/utils";

export async function getProducts(filters?: {
  category?: string;
  collection?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: string;
  color?: string;
  gender?: string;
  fit?: string;
  sort?: string;
  featured?: boolean;
  trending?: boolean;
  bestSeller?: boolean;
  newDrop?: boolean;
  limit?: number;
}) {
  const where: Record<string, unknown> = { isActive: true };

  if (filters?.search) {
    where.OR = [
      { name: { contains: filters.search, mode: "insensitive" } },
      { description: { contains: filters.search, mode: "insensitive" } },
      { tags: { has: filters.search.toLowerCase() } },
    ];
  }

  if (filters?.featured) where.isFeatured = true;
  if (filters?.trending) where.isTrending = true;
  if (filters?.bestSeller) where.isBestSeller = true;
  if (filters?.newDrop) where.isNewDrop = true;
  if (filters?.gender) where.gender = filters.gender;
  if (filters?.fit) where.fit = filters.fit;

  if (filters?.minPrice || filters?.maxPrice) {
    where.price = {
      ...(filters.minPrice && { gte: filters.minPrice }),
      ...(filters.maxPrice && { lte: filters.maxPrice }),
    };
  }

  if (filters?.category) {
    where.categories = {
      some: { category: { slug: filters.category } },
    };
  }

  if (filters?.collection) {
    where.collections = {
      some: { collection: { slug: filters.collection } },
    };
  }

  let orderBy: Record<string, string> = { createdAt: "desc" };
  switch (filters?.sort) {
    case "price-asc":
      orderBy = { price: "asc" };
      break;
    case "price-desc":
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

  try {
    const products = await prisma.product.findMany({
      where,
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        variants: true,
      },
      orderBy,
      take: filters?.limit,
    });
    return serializePrisma(products);
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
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
  return serializePrisma(product);
}

export async function createProduct(data: unknown) {
  await requireAdmin();
  const parsed = productSchema.parse(data);
  const { categoryIds, collectionIds, ...productData } = parsed;

  const product = await prisma.product.create({
    data: {
      ...productData,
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

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return serializePrisma(product);
}

export async function updateProduct(id: string, data: unknown) {
  await requireAdmin();
  const parsed = productSchema.partial().parse(data);

  const { categoryIds, collectionIds, ...productData } = parsed;

  const product = await prisma.product.update({
    where: { id },
    data: productData,
  });

  if (categoryIds) {
    await prisma.productCategory.deleteMany({ where: { productId: id } });
    await prisma.productCategory.createMany({
      data: categoryIds.map((categoryId) => ({ productId: id, categoryId })),
    });
  }

  if (collectionIds) {
    await prisma.productCollection.deleteMany({ where: { productId: id } });
    await prisma.productCollection.createMany({
      data: collectionIds.map((collectionId) => ({
        productId: id,
        collectionId,
      })),
    });
  }

  revalidatePath("/shop");
  revalidatePath(`/products/${product.slug}`);
  revalidatePath("/admin/products");
  return serializePrisma(product);
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await prisma.product.delete({ where: { id } });
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}

export async function updateInventory(id: string, stock: number) {
  await requireAdmin();
  const product = await prisma.product.update({
    where: { id },
    data: { stock },
  });
  revalidatePath("/admin/products");
  return serializePrisma(product);
}

export async function getCategories() {
  try {
    return await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: { children: true },
    });
  } catch {
    return [];
  }
}

export async function getCollections() {
  try {
    return await prisma.collection.findMany({
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    return [];
  }
}

const defaultSettings = {
  id: "default" as const,
  siteName: "BOIZ Clothing",
  tagline: "Find Your Tribe.",
  logoUrl: null,
  faviconUrl: null,
  primaryColor: "#2563EB",
  accentColor: "#F9A8D4",
  backgroundColor: "#FAFAF9",
  heroVideoUrl: null,
  heroTitle: "FIND YOUR TRIBE",
  heroSubtitle: "Bold streetwear drops for the culture.",
  heroCtaText: "SHOP NOW",
  heroCtaLink: "/shop",
  instagramUrl: null,
  youtubeUrl: null,
  pinterestUrl: null,
  threadsUrl: null,
  linkedinUrl: null,
  facebookUrl: null,
  twitterUrl: null,
  tiktokUrl: null,
  supportEmail: null,
  supportPhone: null,
  seoTitle: null,
  seoDescription: null,
  seoKeywords: null,
  ogImage: null,
  updatedAt: new Date(),
};

export async function getSiteSettings() {
  try {
    return await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {},
      create: {},
    });
  } catch {
    return defaultSettings;
  }
}

export async function getHomepageData() {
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
      getSiteSettings(),
      prisma.banner.findMany({
        where: { isActive: true, location: "homepage" },
        orderBy: { sortOrder: "asc" },
      }).catch(() => []),
      getProducts({ trending: true, limit: 8 }),
      getProducts({ bestSeller: true, limit: 8 }),
      getProducts({ newDrop: true, limit: 8 }),
      getProducts({ featured: true, limit: 8 }),
      getCollections(),
      prisma.homepageSection.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }).catch(() => []),
    ]);

    return serializePrisma({
      settings,
      banners,
      trending,
      bestSellers,
      newDrops,
      featured,
      collections,
      sections,
    });
  } catch {
    return serializePrisma({
      settings: defaultSettings,
      banners: [],
      trending: [],
      bestSellers: [],
      newDrops: [],
      featured: [],
      collections: [],
      sections: [],
    });
  }
}

export async function searchProducts(query: string) {
  if (!query.trim()) return [];
  return getProducts({ search: query, limit: 10 });
}

export async function getRelatedProducts(productId: string, limit = 4) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { collections: true },
  });
  if (!product) return [];

  const collectionIds = product.collections.map((c) => c.collectionId);

  return serializePrisma(
    await prisma.product.findMany({
      where: {
        isActive: true,
        id: { not: productId },
        OR: [
          { collections: { some: { collectionId: { in: collectionIds } } } },
          { categories: { some: { categoryId: { in: [] } } } },
        ],
      },
      include: { images: { take: 1 } },
      take: limit,
    })
  );
}

export async function syncProductImages(productId: string, urls: string[]) {
  const { requireAdmin } = await import("@/lib/auth");
  await requireAdmin();

  await prisma.productImage.deleteMany({ where: { productId } });
  
  if (urls.length > 0) {
    await prisma.productImage.createMany({
      data: urls.map((url, i) => ({
        productId,
        url,
        sortOrder: i,
      })),
    });
  }
}
