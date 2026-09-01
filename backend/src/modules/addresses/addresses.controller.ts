import { Request, Response } from "express";
import { AddressesService } from "./addresses.service";

const service = new AddressesService();

export class AddressesController {
  static async getUserAddresses(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const addresses = await service.getUserAddresses(userId);
      res.json(addresses);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch addresses" });
    }
  }

  static async createAddress(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const address = await service.createAddress(userId, req.body);
      res.status(201).json(address);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create address" });
    }
  }

  static async updateAddress(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const id = String(req.params.id);
      const address = await service.updateAddress(id, userId, req.body);
      res.json(address);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update address" });
    }
  }

  static async deleteAddress(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const id = String(req.params.id);
      const result = await service.deleteAddress(id, userId);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to delete address" });
    }
  }
}
