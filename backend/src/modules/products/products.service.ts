import { ProductsRepository } from "./products.repository";
import { serializePrisma } from "../../utils";

export class ProductsService {
  private repo: ProductsRepository;

  constructor() {
    this.repo = new ProductsRepository();
  }

  async getProducts(params: any) {
    const res = await this.repo.findAll(params);
    return serializePrisma(res);
  }

  async getProductBySlug(slug: string) {
    const product = await this.repo.findBySlug(slug);
    if (!product) return null;
    await this.repo.incrementViewCount(product.id);
    return serializePrisma(product);
  }

  async getProductById(id: string) {
    const product = await this.repo.findById(id);
    if (!product) return null;
    return serializePrisma(product);
  }
}
