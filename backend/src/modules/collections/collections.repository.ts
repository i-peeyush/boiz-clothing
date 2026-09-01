import { prisma } from "../../config/prisma";

export class CollectionsRepository {
  async findAll() {
    return prisma.collection.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    });
  }

  async findBySlug(slug: string) {
    return prisma.collection.findUnique({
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
