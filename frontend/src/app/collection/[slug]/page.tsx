"use client";

import { useEffect, useState, use, Suspense } from "react";
import { productsApi } from "@/lib/api";
import { ShopClient } from "@/components/shop/shop-client";
import type { Product, Category, Collection } from "@/types";

export const dynamic = "force-dynamic";

function CollectionDetailContent({ slug }: { slug: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [productsRes, categoriesRes, collectionsRes] = await Promise.all([
          productsApi.getAll({ collection: slug }),
          productsApi.getCategories(),
          productsApi.getCollections(),
        ]);
        setProducts((productsRes as any)?.data || []);
        setCategories((categoriesRes as any[]) || []);
        setCollections((collectionsRes as any[]) || []);
      } catch (err) {
        setError("Failed to load collection products");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug]);

  return (
    <div>
      <div className="bg-gradient-to-b from-primary/10 via-background to-background py-12 text-center">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-6xl text-primary">
          {formattedTitle} DROP
        </h1>
        <p className="mt-2 text-muted-foreground">
          Exclusive streetwear curated for the {formattedTitle} drop.
        </p>
      </div>

      <ShopClient
        products={products}
        categories={categories}
        collections={collections}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading collection...</div>}>
      <CollectionDetailContent slug={resolvedParams.slug} />
    </Suspense>
  );
}
