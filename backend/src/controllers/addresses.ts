import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthenticatedRequest } from "../middleware/auth";
import { requireAuth } from "../services/auth";
import { addressSchema } from "../validations";

export const getAddresses = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const addresses = await prisma.address.findMany({
      where: { userId: user.id },
      orderBy: { isDefault: "desc" },
    });
    res.json(addresses);
  } catch (error) {
    console.error("Get addresses error:", error);
    res.status(500).json({ error: "Failed to fetch addresses" });
  }
};

export const createAddress = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const parsed = addressSchema.parse(req.body);

    if (parsed.isDefault) {
      await prisma.address.updateMany({
        where: { userId: user.id },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.create({
      data: {
        ...(parsed as any),
        userId: user.id,
      },
    });

    res.status(201).json(address);
  } catch (error) {
    console.error("Create address error:", error);
    res.status(500).json({ error: "Failed to create address" });
  }
};

export const updateAddress = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const { id } = req.params;
    const addressId = id as string;
    const parsed = addressSchema.parse(req.body);

    if (parsed.isDefault) {
      await prisma.address.updateMany({
        where: { userId: user.id, id: { not: addressId as any } },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.update({
      where: { id: addressId, userId: user.id },
      data: parsed as any,
    });

    res.json(address);
  } catch (error) {
    console.error("Update address error:", error);
    res.status(500).json({ error: "Failed to update address" });
  }
};

export const deleteAddress = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const { id } = req.params;
    const addressId = id as string;

    await prisma.address.delete({
      where: { id: addressId, userId: user.id },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Delete address error:", error);
    res.status(500).json({ error: "Failed to delete address" });
  }
};

export const setDefaultAddress = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const user = await requireAuth(req.userId || "");
    const { id } = req.params;
    const addressId = id as string;

    await prisma.address.updateMany({
      where: { userId: user.id },
      data: { isDefault: false },
    });

    const address = await prisma.address.update({
      where: { id: addressId, userId: user.id },
      data: { isDefault: true },
    });

    res.json(address);
  } catch (error) {
    console.error("Set default address error:", error);
    res.status(500).json({ error: "Failed to set default address" });
  }
};