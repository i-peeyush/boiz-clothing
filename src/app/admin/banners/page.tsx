export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { BannersClient } from "./banners-client";

export const metadata = {
  title: "Manage Banners",
  description: "Manage homepage banners and carousel items.",
};

export default async function AdminBannersPage() {
  const banners = await prisma.banner.findMany({
    orderBy: { sortOrder: "asc" },
  });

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
