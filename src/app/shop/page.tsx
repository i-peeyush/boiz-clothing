export const dynamic = "force-dynamic";

import { getProducts, getCategories, getCollections } from "@/lib/actions/products";
import { ShopClient } from "@/components/shop/shop-client";

export const metadata = {
  title: "Shop",
  description: "Browse premium streetwear from BOIZ Clothing.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; collection?: string; sort?: string }>;
}) {
  const params = await searchParams;

  const [products, categories, collections] = await Promise.all([
    getProducts({
      search: params.q,
      category: params.category,
      collection: params.collection,
      sort: params.sort,
    }),
    getCategories(),
    getCollections(),
  ]);

  return (
    <ShopClient
      products={products}
      categories={categories}
      collections={collections}
      initialQuery={params.q}
    />
  );
}
