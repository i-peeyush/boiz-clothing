"use client";

import { useState } from "react";
import { createBanner, deleteBanner } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageUpload } from "@/components/admin/image-upload";
import { toast } from "sonner";
import { Plus, Trash2, Eye, EyeOff } from "lucide-react";
import Image from "next/image";

interface BannersClientProps {
  initialBanners: {
    id: string;
    title: string;
    subtitle: string | null;
    image: string;
    link: string | null;
    ctaText: string | null;
    location: string;
    sortOrder: number;
    isActive: boolean;
  }[];
}

export function BannersClient({ initialBanners }: BannersClientProps) {
  const [banners, setBanners] = useState(initialBanners);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (uploadedImages.length === 0) {
      toast.error("Please upload a banner image");
      return;
    }

    setLoading(true);
    const form = new FormData(e.currentTarget);

    try {
      const data = {
        title: form.get("title") as string,
        subtitle: form.get("subtitle") as string || undefined,
        image: uploadedImages[0],
        link: form.get("link") as string || undefined,
        ctaText: form.get("ctaText") as string || undefined,
        location: form.get("location") as string || "homepage",
        sortOrder: Number(form.get("sortOrder")) || 0,
        isActive: true,
      };

      const newBanner = await createBanner(data);
      setBanners((prev) => [...prev, newBanner]);
      setShowAddForm(false);
      setUploadedImages([]);
      toast.success("Banner added successfully!");
    } catch {
      toast.error("Failed to add banner");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    try {
      await deleteBanner(id);
      setBanners((prev) => prev.filter((b) => b.id !== id));
      toast.success("Banner deleted");
    } catch {
      toast.error("Failed to delete banner");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="mr-2 h-4 w-4" /> Add Banner
        </Button>
      </div>

      {showAddForm && (
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Add New Banner</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <Label htmlFor="title">Banner Title</Label>
                <Input id="title" name="title" required />
              </div>
              <div>
                <Label htmlFor="subtitle">Subtitle / Callout</Label>
                <Input id="subtitle" name="subtitle" />
              </div>
              <div>
                <Label>Banner Image</Label>
                <div className="mt-2">
                  <ImageUpload
                    value={uploadedImages}
                    onChange={(urls) => setUploadedImages(urls)}
                    onRemove={(url) => setUploadedImages((prev) => prev.filter((u) => u !== url))}
                    maxFiles={1}
                    type="banner"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="link">Redirect Link (e.g. /collections/anime)</Label>
                  <Input id="link" name="link" />
                </div>
                <div>
                  <Label htmlFor="ctaText">CTA Button Text (e.g. Shop Now)</Label>
                  <Input id="ctaText" name="ctaText" defaultValue="Shop Now" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Display Location</Label>
                  <Input id="location" name="location" defaultValue="homepage" />
                </div>
                <div>
                  <Label htmlFor="sortOrder">Sort Order</Label>
                  <Input id="sortOrder" name="sortOrder" type="number" defaultValue={0} />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Adding..." : "Save Banner"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {banners.map((banner) => (
          <Card key={banner.id} className="overflow-hidden rounded-3xl border transition-all hover:shadow-md">
            <div className="relative aspect-[21/9] w-full bg-muted">
              <Image src={banner.image} alt={banner.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold font-display uppercase tracking-tight">{banner.title}</h3>
                {banner.subtitle && <p className="text-sm text-white/80">{banner.subtitle}</p>}
              </div>
            </div>
            <CardContent className="flex items-center justify-between p-6">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Location: <span className="font-semibold text-foreground capitalize">{banner.location}</span></p>
                <p className="text-xs text-muted-foreground">Sort order: <span className="font-semibold text-foreground">{banner.sortOrder}</span></p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(banner.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {banners.length === 0 && !showAddForm && (
          <div className="col-span-2 py-16 text-center text-muted-foreground border-2 border-dashed rounded-3xl">
            <p>No active banners found. Create one to display it on the homepage!</p>
          </div>
        )}
      </div>
    </div>
  );
}
