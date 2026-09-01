import type { MetadataRoute } from "next";
import { productsApi } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://boizclothing.com";

  const staticPages = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/faqs",
    "/shipping",
    "/privacy",
    "/refunds",
    "/terms",
    "/careers",
    "/track-order",
    "/store-locator",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  try {
    const productsRes = (await productsApi.getAll()) as any;
    const products = productsRes?.data || [];

    const productPages = products.map((p: any) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    }));

    const collections = ((await productsApi.getCollections()) as any[]) || [];

    const collectionPages = collections.map((c: any) => ({
      url: `${baseUrl}/collections/${c.slug}`,
      lastModified: c.updatedAt ? new Date(c.updatedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    return [...staticPages, ...productPages, ...collectionPages];
  } catch {
    return staticPages;
  }
}
