import { CollectionsRepository } from "./collections.repository";
import { serializePrisma } from "../../utils";

export class CollectionsService {
  private repo = new CollectionsRepository();

  async getCollections() {
    const collections = await this.repo.findAll();
    return serializePrisma(collections);
  }

  async getCollectionBySlug(slug: string) {
    const collection = await this.repo.findBySlug(slug);
    if (!collection) return null;
    return serializePrisma(collection);
  }
}
