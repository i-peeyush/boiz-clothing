import { CategoriesRepository } from "./categories.repository";
import { serializePrisma } from "../../utils";

export class CategoriesService {
  private repo = new CategoriesRepository();

  async getCategories() {
    const categories = await this.repo.findAll();
    return serializePrisma(categories);
  }

  async getCategoryBySlug(slug: string) {
    const category = await this.repo.findBySlug(slug);
    if (!category) return null;
    return serializePrisma(category);
  }
}
