import { CartRepository } from "./cart.repository";
import { serializePrisma } from "../../utils";

export class CartService {
  private repo = new CartRepository();

  async getCart(userId?: string, sessionId?: string) {
    const items = await this.repo.getCart(userId, sessionId);
    return serializePrisma(items);
  }

  async addItem(data: any) {
    const item = await this.repo.addItem(data);
    return serializePrisma(item);
  }

  async updateQuantity(id: string, quantity: number) {
    const item = await this.repo.updateQuantity(id, quantity);
    return serializePrisma(item);
  }

  async removeItem(id: string) {
    await this.repo.removeItem(id);
    return { success: true };
  }

  async clearCart(userId?: string, sessionId?: string) {
    await this.repo.clearCart(userId, sessionId);
    return { success: true };
  }
}
