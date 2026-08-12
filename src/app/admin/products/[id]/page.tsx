import { prisma } from "@/lib/prisma";
import { EditProductClient } from "./edit-product-client";
import { getCategories, getCollections } from "@/lib/actions/products";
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
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        videos: { orderBy: { sortOrder: "asc" } },
        categories: true,
        collections: true,
        variants: true,
      },
    }),
    getCategories(),
    getCollections(),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="text-3xl font-bold">Edit Product</h1>
      <p className="text-muted-foreground">Modify details for &quot;{product.name}&quot;</p>
      <div className="mt-8">
        <EditProductClient
          product={serializePrisma(product)}
          categories={categories}
          collections={collections}
        />
      </div>
    </div>
  );
}
