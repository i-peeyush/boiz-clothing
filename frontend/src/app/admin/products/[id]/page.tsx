import { productsApi } from "@/lib/api";
import { EditProductClient } from "./edit-product-client";
import { notFound } from "next/navigation";
import { serializePrisma } from "@/lib/utils";

export const metadata = {
  title: "Edit Product",
  description: "Edit product details, images, categories and collections.",
};

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, categories, collections] = await Promise.all([
    productsApi.getById(id).catch(() => null),
    productsApi.getCategories().then((res) => (res as any[]) || []).catch(() => []),
    productsApi.getCollections().then((res) => (res as any[]) || []).catch(() => []),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="text-3xl font-bold">Edit Product</h1>
      <p className="text-muted-foreground">Modify details for &quot;{(product as any)?.name}&quot;</p>
      <div className="mt-8">
        <EditProductClient
          product={serializePrisma(product as any)}
          categories={categories}
          collections={collections}
        />
      </div>
    </div>
  );
}
