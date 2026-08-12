export const dynamic = "force-dynamic";

import { getCollections } from "@/lib/actions/products";
import { CollectionsClient } from "./collections-client";

export const metadata = {
  title: "Manage Collections",
  description: "Manage clothing drops and collections for BOIZ Clothing.",
};

export default async function AdminCollectionsPage() {
  const collections = await getCollections();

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
