import { prisma } from "../../config/prisma";
import { serializePrisma } from "../../utils";

export class SettingsService {
  async getSiteSettings() {
    let settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          id: "default",
          siteName: "BOIZ Clothing",
          tagline: "Find Your Tribe.",
          heroTitle: "FIND YOUR TRIBE",
          heroSubtitle: "Bold streetwear drops for the culture. Limited editions. Premium fits.",
        },
      });
    }
    const banners = await prisma.banner.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return {
      settings: serializePrisma(settings),
      banners: serializePrisma(banners),
    };
  }

  async updateSiteSettings(data: any) {
    const settings = await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data },
    });
    return serializePrisma(settings);
  }
}
