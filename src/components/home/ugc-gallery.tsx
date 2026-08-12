"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Instagram, Upload, ZoomIn } from "lucide-react";

const initialFits = [
  { id: 1, handle: "@itsnk", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80", tags: ["Oversized Tee", "Cargo"] },
  { id: 2, handle: "@sneakerhead", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80", tags: ["Anime Hoodie"] },
  { id: 3, handle: "@riya_tribal", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80", tags: ["Vintage Sweatshirt"] },
  { id: 4, handle: "@streetboiz", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80", tags: ["Caps"] },
];

export function UGCGallery() {
  const [fits, setFits] = useState(initialFits);
  const [activeFit, setActiveFit] = useState<typeof fits[0] | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [handle, setHandle] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const handleMockUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle || !fileUrl) return;

    setLoading(true);
    setTimeout(() => {
      const newFit = {
        id: Date.now(),
        handle: handle.startsWith("@") ? handle : `@${handle}`,
        image: fileUrl,
        tags: ["Tribe Fit"],
      };

      setFits((prev) => [newFit, ...prev]);
      setUploadOpen(false);
      setHandle("");
      setFileUrl("");
      setLoading(false);
      toast.success("Fit uploaded successfully! Welcome to the tribe.");
    }, 1200);
  };

  return (
    <section className="py-20 bg-background" aria-labelledby="ugc-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 border-b pb-6 sm:flex-row">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
              <Instagram className="h-4 w-4" /> Wear BOIZ
            </span>
            <h2
              id="ugc-heading"
              className="font-display text-4xl font-black uppercase mt-1"
            >
              Tribe Showcase
            </h2>
          </div>
          <Button onClick={() => setUploadOpen(true)}>
            <Upload className="mr-2 h-4 w-4" /> Share Your Fit
          </Button>
        </div>

        <div className="mt-10 grid gap-6 grid-cols-2 md:grid-cols-4">
          {fits.map((fit) => (
            <div
              key={fit.id}
              onClick={() => setActiveFit(fit)}
              className="relative overflow-hidden rounded-3xl aspect-[3/4] group bg-muted border cursor-pointer"
            >
              <Image
                src={fit.image}
                alt={`BOIZ style by ${fit.handle}`}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-between p-4 text-white">
                <span className="self-end rounded-full bg-white/10 p-2 backdrop-blur-sm">
                  <ZoomIn className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-sm font-bold">{fit.handle}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {fit.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Dialog */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle>Share Your Fit</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleMockUpload} className="space-y-4 pt-4">
            <div>
              <Label htmlFor="handle">Instagram / TikTok Handle</Label>
              <Input
                id="handle"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="e.g. @yourhandle"
                required
              />
            </div>
            <div>
              <Label htmlFor="image">Fit Image URL (or Unsplash URL)</Label>
              <Input
                id="image"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Uploading..." : "Publish Fit"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Lightbox Dialog */}
      {activeFit && (
        <Dialog open={!!activeFit} onOpenChange={() => setActiveFit(null)}>
          <DialogContent className="max-w-lg rounded-3xl p-0 overflow-hidden border-none">
            <div className="relative aspect-[3/4] w-full">
              <Image src={activeFit.image} alt={activeFit.handle} fill className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <p className="font-mono text-lg font-bold">{activeFit.handle}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeFit.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold backdrop-blur-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
