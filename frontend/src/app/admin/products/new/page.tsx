import { productsApi } from "@/lib/api";
import { NewProductClient } from "./new-product-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Add Product",
  description: "Create a new clothing item for BOIZ Clothing.",
};

export default async function NewProductPage() {
  const [categories, collections] = await Promise.all([
    productsApi.getCategories().then((res) => (res as any[]) || []).catch(() => []),
    productsApi.getCollections().then((res) => (res as any[]) || []).catch(() => []),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold">Add Product</h1>
      <p className="text-muted-foreground">Add a new streetwear clothing item to your catalog</p>
      <div className="mt-8">
        <NewProductClient categories={categories} collections={collections} />
      </div>
    </div>
  );
}
