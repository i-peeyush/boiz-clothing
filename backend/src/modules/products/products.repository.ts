import { prisma } from "../../config/prisma";

export class ProductsRepository {
  async findAll(params: {
    category?: string;
    collection?: string;
    gender?: string;
    fit?: string;
    material?: string;
    color?: string;
    size?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    isFeatured?: boolean;
    isNewDrop?: boolean;
    isLimitedEdition?: boolean;
    isTrending?: boolean;
    isBestSeller?: boolean;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    limit?: number;
  }) {
    const {
      category,
      collection,
      gender,
      fit,
      material,
      color,
      size,
      minPrice,
      maxPrice,
      search,
      isFeatured,
      isNewDrop,
      isLimitedEdition,
      isTrending,
      isBestSeller,
      sortBy = "createdAt",
      sortOrder = "desc",
      page = 1,
      limit = 12,
    } = params;

    const where: any = { isActive: true };

    if (category) {
      where.categories = {
        some: { category: { slug: category } },
      };
    }

    if (collection) {
      where.collections = {
        some: { collection: { slug: collection } },
      };
    }

    if (gender) where.gender = { equals: gender, mode: "insensitive" };
    if (fit) where.fit = { equals: fit, mode: "insensitive" };
    if (material) where.material = { contains: material, mode: "insensitive" };
    if (isFeatured !== undefined) where.isFeatured = isFeatured;
    if (isNewDrop !== undefined) where.isNewDrop = isNewDrop;
    if (isLimitedEdition !== undefined) where.isLimitedEdition = isLimitedEdition;
    if (isTrending !== undefined) where.isTrending = isTrending;
    if (isBestSeller !== undefined) where.isBestSeller = isBestSeller;

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }

    if (color || size) {
      where.variants = {
        some: {
          ...(color ? { color: { equals: color, mode: "insensitive" } } : {}),
          ...(size ? { size: { equals: size, mode: "insensitive" } } : {}),
        },
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { tags: { hasSome: [search.toLowerCase()] } },
      ];
    }

    const orderBy: any = {};
    if (sortBy === "price_asc") orderBy.price = "asc";
    else if (sortBy === "price_desc") orderBy.price = "desc";
    else if (sortBy === "popular") orderBy.soldCount = "desc";
    else if (sortBy === "rating") orderBy.averageRating = "desc";
    else orderBy[sortBy] = sortOrder;

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          images: { orderBy: { sortOrder: "asc" } },
          variants: true,
          categories: { include: { category: true } },
          collections: { include: { collection: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findBySlug(slug: string) {
    return prisma.product.findUnique({
      where: { slug },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        videos: { orderBy: { sortOrder: "asc" } },
        variants: true,
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        faqs: { orderBy: { sortOrder: "asc" } },
        reviews: {
          take: 5,
          orderBy: { createdAt: "desc" },
          include: { user: { select: { firstName: true, lastName: true, imageUrl: true } } },
        },
      },
    });
  }

  async findById(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        videos: true,
        variants: true,
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        faqs: true,
      },
    });
  }

  async incrementViewCount(id: string) {
    return prisma.product.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
  }
}
