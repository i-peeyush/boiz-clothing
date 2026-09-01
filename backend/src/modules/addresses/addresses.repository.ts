import { prisma } from "../../config/prisma";

export class AddressesRepository {
  async findByUserId(userId: string) {
    return prisma.address.findMany({
      where: { userId },
      orderBy: { isDefault: "desc" },
    });
  }

  async createAddress(userId: string, data: any) {
    if (data.isDefault) {
      await prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }
    return prisma.address.create({
      data: { ...data, userId },
    });
  }

  async updateAddress(id: string, userId: string, data: any) {
    if (data.isDefault) {
      await prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }
    return prisma.address.update({
      where: { id },
      data,
    });
  }

  async deleteAddress(id: string, userId: string) {
    return prisma.address.deleteMany({
      where: { id, userId },
    });
  }
}
