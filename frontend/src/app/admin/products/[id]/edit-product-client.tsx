"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageUpload } from "@/components/admin/image-upload";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

interface EditProductClientProps {
  product: {
    id: string;
    name: string;
    slug: string;
    sku: string;
    description: string;
    shortDescription: string | null;
    price: any; // Decimal
    compareAtPrice: any; // Decimal
    stock: number;
    fit: string | null;
    gender: string | null;
    material: string | null;
    washInstructions: string | null;
    deliveryInfo: string | null;
    isFeatured: boolean;
    isNewDrop: boolean;
    isLimitedEdition: boolean;
    isTrending: boolean;
    isBestSeller: boolean;
    isActive: boolean;
    images: { id: string; url: string }[];
    categories: { categoryId: string }[];
    collections: { collectionId: string }[];
  };
  categories: { id: string; name: string }[];
  collections: { id: string; name: string }[];
}

export function EditProductClient({
  product,
  categories,
  collections,
}: EditProductClientProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>(product.images.map((img) => img.url));

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    product.categories.map((c) => c.categoryId)
  );
  const [selectedCollections, setSelectedCollections] = useState<string[]>(
    product.collections.map((c) => c.collectionId)
  );

  const handleCategoryToggle = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCollectionToggle = (id: string) => {
    setSelectedCollections((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);

    try {
      // 1. Update general details
      await adminApi.updateProduct(product.id, {
        name: form.get("name") as string,
        slug: form.get("slug") as string,
        description: form.get("description") as string,
        shortDescription: form.get("shortDescription") as string || undefined,
        sku: form.get("sku") as string,
        price: Number(form.get("price")),
        compareAtPrice: form.get("compareAtPrice")
          ? Number(form.get("compareAtPrice"))
          : undefined,
        stock: Number(form.get("stock")),
        material: form.get("material") as string || undefined,
        washInstructions: form.get("washInstructions") as string || undefined,
        deliveryInfo: form.get("deliveryInfo") as string || undefined,
        gender: form.get("gender") as string || undefined,
        fit: form.get("fit") as string || undefined,
        isActive: form.get("isActive") === "on",
        isFeatured: form.get("isFeatured") === "on",
        isNewDrop: form.get("isNewDrop") === "on",
        isLimitedEdition: form.get("isLimitedEdition") === "on",
        isTrending: form.get("isTrending") === "on",
        isBestSeller: form.get("isBestSeller") === "on",
        categoryIds: selectedCategories,
        collectionIds: selectedCollections,
      });

      // 2. Sync images
      if (images.length > 0) {
        for (const imgUrl of images) {
          await adminApi.addProductImage(product.id, imgUrl);
        }
      }

      toast.success("Product updated!");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update product");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this product? This action is permanent.")) return;
    setLoading(true);
    try {
      await adminApi.deleteProduct(product.id);
      toast.success("Product deleted");
      router.push("/admin/products");
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="destructive"
          onClick={handleDelete}
          disabled={loading}
        >
          <Trash2 className="mr-2 h-4 w-4" /> Delete Product
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Basic Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" name="name" defaultValue={product.name} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="slug">Slug</Label>
                  <Input id="slug" name="slug" defaultValue={product.slug} required />
                </div>
                <div>
                  <Label htmlFor="sku">SKU</Label>
                  <Input id="sku" name="sku" defaultValue={product.sku} required />
                </div>
              </div>
              <div>
                <Label htmlFor="shortDescription">Short Description</Label>
                <Input id="shortDescription" name="shortDescription" defaultValue={product.shortDescription ?? ""} />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  name="description"
                  defaultValue={product.description}
                  required
                  rows={5}
                  className="flex w-full rounded-2xl border border-input bg-background px-4 py-2 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Pricing & Inventory</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="price">Price (₹)</Label>
                <Input id="price" name="price" type="number" defaultValue={Number(product.price)} required />
              </div>
              <div>
                <Label htmlFor="compareAtPrice">Compare At Price (₹)</Label>
                <Input id="compareAtPrice" name="compareAtPrice" type="number" defaultValue={product.compareAtPrice ? Number(product.compareAtPrice) : ""} />
              </div>
              <div>
                <Label htmlFor="stock">Stock</Label>
                <Input id="stock" name="stock" type="number" defaultValue={product.stock} required />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fit">Fit (e.g. Oversized, Regular)</Label>
                  <Input id="fit" name="fit" defaultValue={product.fit ?? ""} />
                </div>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Input id="gender" name="gender" defaultValue={product.gender ?? ""} />
                </div>
              </div>
              <div>
                <Label htmlFor="material">Material</Label>
                <Input id="material" name="material" defaultValue={product.material ?? ""} />
              </div>
              <div>
                <Label htmlFor="washInstructions">Wash Instructions</Label>
                <Input id="washInstructions" name="washInstructions" defaultValue={product.washInstructions ?? ""} />
              </div>
              <div>
                <Label htmlFor="deliveryInfo">Delivery Details</Label>
                <Input id="deliveryInfo" name="deliveryInfo" defaultValue={product.deliveryInfo ?? ""} />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Media Upload</CardTitle>
            </CardHeader>
            <CardContent>
              <ImageUpload
                value={images}
                onChange={(urls) => setImages(urls)}
                onRemove={(url) => setImages((prev) => prev.filter((u) => u !== url))}
                maxFiles={6}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat.id)}
                    onChange={() => handleCategoryToggle(cat.id)}
                    className="h-4 w-4 rounded border-gray-300 text-primary"
                  />
                  {cat.name}
                </label>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Collections</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {collections.map((col) => (
                <label key={col.id} className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={selectedCollections.includes(col.id)}
                    onChange={() => handleCollectionToggle(col.id)}
                    className="h-4 w-4 rounded border-gray-300 text-primary"
                  />
                  {col.name}
                </label>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border">
            <CardHeader>
              <CardTitle>Flags & Promos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                ["isActive", "Active in Catalog", product.isActive],
                ["isFeatured", "Featured On Home", product.isFeatured],
                ["isNewDrop", "New Drop Live", product.isNewDrop],
                ["isLimitedEdition", "Limited Edition", product.isLimitedEdition],
                ["isTrending", "Trending Now", product.isTrending],
                ["isBestSeller", "Best Seller", product.isBestSeller],
              ].map(([name, label, defaultValue]) => (
                <label key={name as string} className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    name={name as string}
                    defaultChecked={defaultValue as boolean}
                    className="h-4 w-4 rounded border-gray-300 text-primary"
                  />
                  {label as string}
                </label>
              ))}
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Saving Changes..." : "Save Product"}
          </Button>
        </div>
      </div>
    </form>
  );
}
