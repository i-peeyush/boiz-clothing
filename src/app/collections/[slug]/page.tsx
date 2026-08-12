export const dynamic = "force-dynamic";

import { getProducts } from "@/lib/actions/products";
import { getCollections } from "@/lib/actions/products";
import { ShopClient } from "@/components/shop/shop-client";
import { notFound } from "next/navigation";

const collectionMap: Record<string, { title: string; filter: Parameters<typeof getProducts>[0] }> = {
  "new-drops": { title: "New Drops", filter: { newDrop: true } },
  "best-sellers": { title: "Best Sellers", filter: { bestSeller: true } },
  "limited-edition": { title: "Limited Edition", filter: { featured: true } },
  anime: { title: "Anime Collection", filter: { collection: "anime" } },
  marvel: { title: "Marvel Collection", filter: { collection: "marvel" } },
  street: { title: "Street Collection", filter: { collection: "street" } },
  vintage: { title: "Vintage Collection", filter: { collection: "vintage" } },
  trending: { title: "Trending", filter: { trending: true } },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = collectionMap[slug];
  return {
    title: config?.title ?? "Collection",
    description: `Shop ${config?.title ?? "collection"} from BOIZ Clothing.`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = collectionMap[slug];

  if (!config && slug !== "gen-z") {
    const collections = await getCollections();
    const collection = collections.find((c) => c.slug === slug);
    if (!collection) notFound();
  }

  const filter = config?.filter ?? { collection: slug };
  const [products, categories, collections] = await Promise.all([
    getProducts(filter),
    getCollections(),
    getCollections(),
  ]);

  return (
    <div>
      <div className="bg-primary px-4 py-12 text-center text-primary-foreground">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">
          {config?.title ?? slug.replace(/-/g, " ")}
        </h1>
      </div>
      <ShopClient
        products={products}
        categories={categories}
        collections={collections}
      />
    </div>
  );
}
