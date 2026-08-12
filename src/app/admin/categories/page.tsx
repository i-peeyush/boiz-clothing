export const dynamic = "force-dynamic";

import { getCategories } from "@/lib/actions/products";
import { CategoriesClient } from "./categories-client";

export const metadata = {
  title: "Manage Categories",
  description: "Manage clothing categories for BOIZ Clothing.",
};

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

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
