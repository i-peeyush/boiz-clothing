"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShopClient } from "@/components/shop/shop-client";
import { productsApi } from "@/lib/api";
import type { Product, Category, Collection } from "@/types";

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "";
  const initialCollection = searchParams.get("collection") ?? "";
  const initialSort = searchParams.get("sort") ?? "";

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [productsRes, categoriesRes, collectionsRes] = await Promise.all([
          productsApi.getAll({
            search: initialQuery,
            category: initialCategory,
            collection: initialCollection,
            sort: initialSort,
          }),
          productsApi.getCategories(),
          productsApi.getCollections(),
        ]);
        setProducts((productsRes as any)?.data || []);
        setCategories((categoriesRes as any[]) || []);
        setCollections((collectionsRes as any[]) || []);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [initialQuery, initialCategory, initialCollection, initialSort]);

  return (
    <ShopClient
      products={products}
      categories={categories}
      collections={collections}
      initialQuery={initialQuery}
      loading={loading}
      error={error}
    />
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}