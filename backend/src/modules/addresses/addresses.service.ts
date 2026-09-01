import { AddressesRepository } from "./addresses.repository";
import { serializePrisma } from "../../utils";

export class AddressesService {
  private repo = new AddressesRepository();

  async getUserAddresses(userId: string) {
    const addresses = await this.repo.findByUserId(userId);
    return serializePrisma(addresses);
  }

  async createAddress(userId: string, data: any) {
    const address = await this.repo.createAddress(userId, data);
    return serializePrisma(address);
  }

  async updateAddress(id: string, userId: string, data: any) {
    const address = await this.repo.updateAddress(id, userId, data);
    return serializePrisma(address);
  }

  async deleteAddress(id: string, userId: string) {
    await this.repo.deleteAddress(id, userId);
    return { success: true };
  }
}
