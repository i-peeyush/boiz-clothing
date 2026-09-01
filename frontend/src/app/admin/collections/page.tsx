export const dynamic = "force-dynamic";

import { productsApi } from "@/lib/api";
import { CollectionsClient } from "./collections-client";

export const metadata = {
  title: "Manage Collections",
  description: "Manage clothing drops and collections for BOIZ Clothing.",
};

export default async function AdminCollectionsPage() {
  let collections: any[] = [];
  try {
    collections = ((await productsApi.getCollections()) as any[]) || [];
  } catch (err) {
    console.error("Failed to fetch collections:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Collections</h1>
      <p className="text-muted-foreground">Manage your brand collections and special releases</p>
      <div className="mt-8">
        <CollectionsClient initialCollections={collections} />
      </div>
    </div>
  );
}
