import { WishlistRepository } from "./wishlist.repository";
import { serializePrisma } from "../../utils";

export class WishlistService {
  private repo = new WishlistRepository();

  async getWishlist(userId: string) {
    const items = await this.repo.getWishlist(userId);
    return serializePrisma(items);
  }

  async addItem(userId: string, productId: string) {
    const item = await this.repo.addItem(userId, productId);
    return serializePrisma(item);
  }

  async removeItem(userId: string, productId: string) {
    await this.repo.removeItem(userId, productId);
    return { success: true };
  }
}
