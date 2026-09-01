import { Request, Response } from "express";
import { OrdersService } from "./orders.service";

const service = new OrdersService();

export class OrdersController {
  static async createOrder(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      const order = await service.createOrder({ ...req.body, userId });
      res.status(201).json(order);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create order" });
    }
  }

  static async getUserOrders(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ error: "Unauthorized" });
      const orders = await service.getUserOrders(userId);
      res.json(orders);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch orders" });
    }
  }

  static async getOrderByNumber(req: Request, res: Response) {
    try {
      const orderNumber = String(req.params.orderNumber);
      const order = await service.getOrderByNumber(orderNumber);
      if (!order) return res.status(404).json({ error: "Order not found" });
      res.json(order);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch order" });
    }
  }

  static async requestReturn(req: Request, res: Response) {
    try {
      const { orderId, reason, notes } = req.body;
      const result = await service.createReturnRequest(orderId, reason, notes);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to submit return request" });
    }
  }
}
