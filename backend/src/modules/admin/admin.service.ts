import { AdminRepository } from "./admin.repository";
import { serializePrisma } from "../../utils";

export class AdminService {
  private repo = new AdminRepository();

  async getAnalytics() {
    const data = await this.repo.getAnalytics();
    return serializePrisma(data);
  }

  async createProduct(data: any) {
    const product = await this.repo.createProduct(data);
    return serializePrisma(product);
  }

  async updateProduct(id: string, data: any) {
    const product = await this.repo.updateProduct(id, data);
    return serializePrisma(product);
  }

  async deleteProduct(id: string) {
    await this.repo.deleteProduct(id);
    return { success: true };
  }

  async updateOrderStatus(orderId: string, status: any, trackingNumber?: string, trackingUrl?: string) {
    const order = await this.repo.updateOrderStatus(orderId, status, trackingNumber, trackingUrl);
    return serializePrisma(order);
  }

  async getAllOrders() {
    const orders = await this.repo.getAllOrders();
    return serializePrisma(orders);
  }

  async getInventory() {
    const inventory = await this.repo.getInventory();
    return serializePrisma(inventory);
  }

  async updateInventoryStock(variantId: string, stock: number) {
    const variant = await this.repo.updateInventoryStock(variantId, stock);
    return serializePrisma(variant);
  }

  async getReturns() {
    const returns = await this.repo.getReturns();
    return serializePrisma(returns);
  }

  async updateReturnStatus(returnId: string, status: any, notes?: string) {
    const returnReq = await this.repo.updateReturnStatus(returnId, status, notes);
    return serializePrisma(returnReq);
  }

  async getReviews() {
    const reviews = await this.repo.getReviews();
    return serializePrisma(reviews);
  }

  async deleteReview(reviewId: string) {
    await this.repo.deleteReview(reviewId);
    return { success: true };
  }

  async getCustomers() {
    const customers = await this.repo.getCustomers();
    return serializePrisma(customers);
  }

  async getCoupons() {
    const coupons = await this.repo.getCoupons();
    return serializePrisma(coupons);
  }

  async createCoupon(data: any) {
    const coupon = await this.repo.createCoupon(data);
    return serializePrisma(coupon);
  }

  async deleteCoupon(id: string) {
    await this.repo.deleteCoupon(id);
    return { success: true };
  }
}
