import { prisma } from "../../config/prisma";

export class CategoriesRepository {
  async findAll() {
    return prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    });
  }

  async findBySlug(slug: string) {
    return prisma.category.findUnique({
      where: { slug },
      include: {
        products: {
          include: {
            product: {
              include: { images: true, variants: true },
            },
          },
        },
      },
    });
  }
}
