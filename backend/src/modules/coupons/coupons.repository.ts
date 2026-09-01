import { prisma } from "../../config/prisma";

export class CouponsRepository {
  async findByCode(code: string) {
    return prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });
  }

  async findAll() {
    return prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
  }
}
