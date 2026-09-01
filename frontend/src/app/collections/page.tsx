"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Layers } from "lucide-react";
import { productsApi } from "@/lib/api";
import type { Collection } from "@/types";
import { Button } from "@/components/ui/button";

const defaultCollections = [
  {
    id: "new-drops",
    name: "New Drops",
    slug: "new-drops",
    description: "The latest high-octane streetwear releases.",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=60",
    isFeatured: true,
  },
  {
    id: "anime",
    name: "Anime Collection",
    slug: "anime",
    description: "Iconic Japanese anime graphics meets boxy streetwear fits.",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=60",
    isFeatured: true,
  },
  {
    id: "street",
    name: "Street Culture",
    slug: "street",
    description: "Raw urban aesthetics for everyday hustle.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=60",
    isFeatured: true,
  },
  {
    id: "limited-edition",
    name: "Limited Edition",
    slug: "limited-edition",
    description: "Numbered limited drops that will never restock.",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&auto=format&fit=crop&q=60",
    isLimited: true,
  },
  {
    id: "marvel",
    name: "Marvel Drop",
    slug: "marvel",
    description: "Official Marvel Universe oversized graphic tees.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "vintage",
    name: "Vintage Acid Wash",
    slug: "vintage",
    description: "Retro 90s distressed heavy cotton hoodies & tees.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=60",
  },
];

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productsApi
      .getCollections()
      .then((res: any) => {
        if (Array.isArray(res) && res.length > 0) {
          setCollections(res);
        } else {
          setCollections(defaultCollections as any);
        }
      })
      .catch(() => setCollections(defaultCollections as any))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary"
          >
            <Sparkles className="h-4 w-4" /> Curated Drops
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-5xl font-black uppercase tracking-tight sm:text-7xl"
          >
            All Collections
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Explore curated street fashion drops designed for Gen Z energy. Find your signature tribe fit.
          </motion.p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 animate-pulse rounded-3xl bg-muted" />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((col, index) => (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl border border-border/50 bg-card p-6 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <Image
                  src={col.image || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=60"}
                  alt={col.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                <div className="relative z-10">
                  {col.isLimited && (
                    <span className="mb-2 inline-block rounded-full bg-pink-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      LIMITED DROP
                    </span>
                  )}
                  {col.isFeatured && !col.isLimited && (
                    <span className="mb-2 inline-block rounded-full bg-primary/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      FEATURED
                    </span>
                  )}

                  <h2 className="font-display text-2xl font-black uppercase text-white drop-shadow-md">
                    {col.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-gray-300">
                    {col.description || "Discover the latest streetwear drops."}
                  </p>

                  <Link href={`/collections/${col.slug}`} className="mt-4 inline-block">
                    <Button variant="glass" className="rounded-full gap-2 border-white/20 text-white hover:bg-white hover:text-black">
                      Shop Collection <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
