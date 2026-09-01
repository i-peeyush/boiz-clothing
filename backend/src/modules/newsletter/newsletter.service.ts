import { prisma } from "../../config/prisma";

export class NewsletterService {
  async subscribe(email: string) {
    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { isActive: true },
      create: { email, isActive: true },
    });
    return subscriber;
  }
}
