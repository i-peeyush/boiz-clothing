export const dynamic = "force-dynamic";

import { productsApi } from "@/lib/api";
import { BannersClient } from "./banners-client";

export const metadata = {
  title: "Manage Banners",
  description: "Manage homepage banners and carousel items.",
};

export default async function AdminBannersPage() {
  let banners: any[] = [];
  try {
    const data = (await productsApi.getHomepageData()) as any;
    banners = data?.banners || [];
  } catch (err) {
    console.error("Failed to fetch banners:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Banners</h1>
      <p className="text-muted-foreground">Manage homepage sliders and campaign promos</p>
      <div className="mt-8">
        <BannersClient initialBanners={banners} />
      </div>
    </div>
  );
}
