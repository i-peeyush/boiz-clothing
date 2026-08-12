"use client";

import { useState } from "react";
import { createCollection, deleteCollection } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Plus, Trash2, Layers } from "lucide-react";
import { slugify } from "@/lib/utils";

interface CollectionsClientProps {
  initialCollections: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    isFeatured: boolean;
    isLimited: boolean;
  }[];
}

export function CollectionsClient({ initialCollections }: CollectionsClientProps) {
  const [collections, setCollections] = useState(initialCollections);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isLimited, setIsLimited] = useState(false);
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
      const newCol = await createCollection({
        name,
        slug,
        description: desc || undefined,
        isFeatured,
        isLimited,
      });

      setCollections((prev) => [...prev, newCol]);
      setShowAddForm(false);
      setName("");
      setSlug("");
      setDesc("");
      setIsFeatured(false);
      setIsLimited(false);
      toast.success("Collection created!");
    } catch {
      toast.error("Failed to create collection");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This will delete the collection!")) return;
    try {
      await deleteCollection(id);
      setCollections((prev) => prev.filter((c) => c.id !== id));
      toast.success("Collection deleted");
    } catch {
      toast.error("Failed to delete collection");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="mr-2 h-4 w-4" /> Add Collection
        </Button>
      </div>

      {showAddForm && (
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Add New Collection</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <Label htmlFor="colName">Collection Name</Label>
                <Input
                  id="colName"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Anime Drop"
                  required
                />
              </div>
              <div>
                <Label htmlFor="colSlug">Slug</Label>
                <Input
                  id="colSlug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. anime"
                  required
                />
              </div>
              <div>
                <Label htmlFor="colDesc">Description (Optional)</Label>
                <Input
                  id="colDesc"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Streetwear collection details"
                />
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-primary"
                  />
                  Featured Collection
                </label>
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={isLimited}
                    onChange={(e) => setIsLimited(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-accent"
                  />
                  Limited Collection
                </label>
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
                  {loading ? "Creating..." : "Save Collection"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((col) => (
          <Card
            key={col.id}
            className="rounded-3xl border transition-all hover:border-primary/45 hover:shadow-sm"
          >
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-accent/15 p-2.5 text-accent-foreground">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">{col.name}</h3>
                    {col.isFeatured && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[8px] font-bold text-primary">
                        Featured
                      </span>
                    )}
                    {col.isLimited && (
                      <span className="rounded-full bg-accent/30 px-2 py-0.5 text-[8px] font-bold">
                        Limited
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">/{col.slug}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:bg-destructive/10"
                onClick={() => handleDelete(col.id)}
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
