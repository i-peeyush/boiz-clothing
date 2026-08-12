"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { addressSchema } from "@/lib/validations";

export async function getAddresses() {
  const user = await requireAuth();
  return prisma.address.findMany({
    where: { userId: user.id },
    orderBy: { isDefault: "desc" },
  });
}

export async function createAddress(data: unknown) {
  const user = await requireAuth();
  const parsed = addressSchema.parse(data);

  if (parsed.isDefault) {
    await prisma.address.updateMany({
      where: { userId: user.id },
      data: { isDefault: false },
    });
  }

  const address = await prisma.address.create({
    data: {
      ...parsed,
      userId: user.id,
    },
  });

  revalidatePath("/account/addresses");
  return address;
}

export async function updateAddress(id: string, data: unknown) {
  const user = await requireAuth();
  const parsed = addressSchema.parse(data);

  if (parsed.isDefault) {
    await prisma.address.updateMany({
      where: { userId: user.id, id: { not: id } },
      data: { isDefault: false },
    });
  }

  const address = await prisma.address.update({
    where: { id, userId: user.id },
    data: parsed,
  });

  revalidatePath("/account/addresses");
  return address;
}

export async function deleteAddress(id: string) {
  const user = await requireAuth();
  await prisma.address.delete({
    where: { id, userId: user.id },
  });

  revalidatePath("/account/addresses");
}

export async function setDefaultAddress(id: string) {
  const user = await requireAuth();

  await prisma.address.updateMany({
    where: { userId: user.id },
    data: { isDefault: false },
  });

  const address = await prisma.address.update({
    where: { id, userId: user.id },
    data: { isDefault: true },
  });

  revalidatePath("/account/addresses");
  return address;
}
