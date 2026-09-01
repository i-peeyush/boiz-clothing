import { prisma } from "../../config/prisma";
import { serializePrisma } from "../../utils";

export class AIService {
  async getOutfitRecommendations(productId: string) {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { categories: { include: { category: true } } },
    });

    if (!product) return [];

    const isTeeOrHoodie = product.categories.some((c) =>
      ["oversized-tshirts", "graphic-tshirts", "hoodies", "sweatshirts", "shirts"].includes(c.category.slug)
    );

    const targetCategory = isTeeOrHoodie ? "cargo-pants" : "oversized-tshirts";

    const matches = await prisma.product.findMany({
      where: {
        id: { not: productId },
        categories: { some: { category: { slug: targetCategory } } },
      },
      take: 4,
      include: { images: true },
    });

    return serializePrisma(matches);
  }

  async getRecommendedSize(heightCm: number, weightKg: number, fitPreference: "Oversized" | "Regular" = "Oversized") {
    let size = "M";
    if (weightKg < 60) size = "S";
    else if (weightKg <= 75) size = "M";
    else if (weightKg <= 90) size = "L";
    else size = "XL";

    if (fitPreference === "Oversized" && size !== "XL") {
      const sizes = ["S", "M", "L", "XL"];
      size = sizes[Math.min(sizes.indexOf(size) + 1, sizes.length - 1)];
    }

    return {
      recommendedSize: size,
      fitPreference,
      confidenceScore: 0.94,
      note: "BOIZ oversized fits feature drop shoulders. Size down for a regular fit.",
    };
  }
}
