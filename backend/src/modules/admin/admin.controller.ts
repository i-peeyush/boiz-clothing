import { Request, Response } from "express";
import { AdminService } from "./admin.service";

const service = new AdminService();

export class AdminController {
  static async getAnalytics(req: Request, res: Response) {
    try {
      const analytics = await service.getAnalytics();
      res.json(analytics);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch analytics" });
    }
  }

  static async createProduct(req: Request, res: Response) {
    try {
      const product = await service.createProduct(req.body);
      res.status(201).json(product);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create product" });
    }
  }

  static async updateProduct(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const product = await service.updateProduct(id, req.body);
      res.json(product);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update product" });
    }
  }

  static async deleteProduct(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const result = await service.deleteProduct(id);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to delete product" });
    }
  }

  static async updateOrderStatus(req: Request, res: Response) {
    try {
      const orderId = String(req.params.orderId);
      const { status, trackingNumber, trackingUrl } = req.body;
      const order = await service.updateOrderStatus(orderId, status, trackingNumber, trackingUrl);
      res.json(order);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update order status" });
    }
  }

  static async getAllOrders(req: Request, res: Response) {
    try {
      const orders = await service.getAllOrders();
      res.json(orders);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch orders" });
    }
  }

  static async getInventory(req: Request, res: Response) {
    try {
      const inventory = await service.getInventory();
      res.json(inventory);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch inventory" });
    }
  }

  static async updateInventory(req: Request, res: Response) {
    try {
      const variantId = String(req.params.variantId);
      const { stock } = req.body;
      const variant = await service.updateInventoryStock(variantId, Number(stock));
      res.json(variant);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update inventory" });
    }
  }

  static async getReturns(req: Request, res: Response) {
    try {
      const returns = await service.getReturns();
      res.json(returns);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch returns" });
    }
  }

  static async updateReturnStatus(req: Request, res: Response) {
    try {
      const returnId = String(req.params.returnId);
      const { status, notes } = req.body;
      const result = await service.updateReturnStatus(returnId, status, notes);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update return" });
    }
  }

  static async getReviews(req: Request, res: Response) {
    try {
      const reviews = await service.getReviews();
      res.json(reviews);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch reviews" });
    }
  }

  static async deleteReview(req: Request, res: Response) {
    try {
      const reviewId = String(req.params.reviewId);
      const result = await service.deleteReview(reviewId);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to delete review" });
    }
  }

  static async getCustomers(req: Request, res: Response) {
    try {
      const customers = await service.getCustomers();
      res.json(customers);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch customers" });
    }
  }

  static async getCoupons(req: Request, res: Response) {
    try {
      const coupons = await service.getCoupons();
      res.json(coupons);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch coupons" });
    }
  }

  static async createCoupon(req: Request, res: Response) {
    try {
      const coupon = await service.createCoupon(req.body);
      res.status(201).json(coupon);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create coupon" });
    }
  }

  static async deleteCoupon(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const result = await service.deleteCoupon(id);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to delete coupon" });
    }
  }
}
