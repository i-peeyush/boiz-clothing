export const dynamic = "force-dynamic";

import { productsApi } from "@/lib/api";
import { CategoriesClient } from "./categories-client";

export const metadata = {
  title: "Manage Categories",
  description: "Manage clothing categories for BOIZ Clothing.",
};

export default async function AdminCategoriesPage() {
  let categories: any[] = [];
  try {
    categories = ((await productsApi.getCategories()) as any[]) || [];
  } catch (err) {
    console.error("Failed to fetch categories:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Categories</h1>
      <p className="text-muted-foreground">Manage your product classifications</p>
      <div className="mt-8">
        <CategoriesClient initialCategories={categories} />
      </div>
    </div>
  );
}
