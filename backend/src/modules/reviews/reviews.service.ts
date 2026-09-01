import { ReviewsRepository } from "./reviews.repository";
import { serializePrisma } from "../../utils";

export class ReviewsService {
  private repo = new ReviewsRepository();

  async getProductReviews(productId: string, page = 1, limit = 10) {
    const res = await this.repo.findByProductId(productId, page, limit);
    return serializePrisma(res);
  }

  async createReview(data: any) {
    const review = await this.repo.createReview(data);
    return serializePrisma(review);
  }

  async markHelpful(reviewId: string) {
    const review = await this.repo.markHelpful(reviewId);
    return serializePrisma(review);
  }
}
