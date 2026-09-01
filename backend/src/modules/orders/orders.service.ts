import { OrdersRepository } from "./orders.repository";
import { serializePrisma } from "../../utils";

export class OrdersService {
  private repo = new OrdersRepository();

  async createOrder(data: any) {
    const order = await this.repo.createOrder(data);
    return serializePrisma(order);
  }

  async getUserOrders(userId: string) {
    const orders = await this.repo.findByUserId(userId);
    return serializePrisma(orders);
  }

  async getOrderByNumber(orderNumber: string) {
    const order = await this.repo.findByOrderNumber(orderNumber);
    if (!order) return null;
    return serializePrisma(order);
  }

  async createReturnRequest(orderId: string, reason: string, notes?: string) {
    const returnReq = await this.repo.createReturnRequest(orderId, reason, notes);
    return serializePrisma(returnReq);
  }
}
