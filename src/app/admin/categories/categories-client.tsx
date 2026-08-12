"use client";

import { useState } from "react";
import { createCategory, deleteCategory } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Plus, Trash2, FolderOpen } from "lucide-react";
import { slugify } from "@/lib/utils";

interface CategoriesClientProps {
  initialCategories: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
  }[];
}

export function CategoriesClient({ initialCategories }: CategoriesClientProps) {
  const [categories, setCategories] = useState(initialCategories);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(slugify(val));
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) return;
    setLoading(true);

    try {
      const newCat = await createCategory({
        name,
        slug,
        description: desc || undefined,
      });

      setCategories((prev) => [...prev, newCat]);
      setShowAddForm(false);
      setName("");
      setSlug("");
      setDesc("");
      toast.success("Category created!");
    } catch {
      toast.error("Failed to create category. Slug might be duplicate.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This will delete the category!")) return;
    try {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
      toast.success("Category deleted");
    } catch {
      toast.error("Failed to delete category");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="mr-2 h-4 w-4" /> Add Category
        </Button>
      </div>

      {showAddForm && (
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Add New Category</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <Label htmlFor="catName">Category Name</Label>
                <Input
                  id="catName"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Graphic T-shirts"
                  required
                />
              </div>
              <div>
                <Label htmlFor="catSlug">Slug</Label>
                <Input
                  id="catSlug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. graphic-tshirts"
                  required
                />
              </div>
              <div>
                <Label htmlFor="catDesc">Description (Optional)</Label>
                <Input
                  id="catDesc"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Short explanation of category items"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Save Category"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Card
            key={cat.id}
            className="rounded-3xl border transition-all hover:border-primary/40 hover:shadow-sm"
          >
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-2.5 text-primary">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground">/{cat.slug}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:bg-destructive/10"
                onClick={() => handleDelete(cat.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
