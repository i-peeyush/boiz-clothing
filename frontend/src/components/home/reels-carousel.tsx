"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Heart, Share2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const REELS = [
  {
    id: 1,
    creator: "@boiztribe",
    title: "Oversized Tribe Fit Check 🔥",
    likes: "42.8K",
    productName: "BOIZ Oversized Tribe Tee",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    slug: "boiz-oversized-tribe-tee",
  },
  {
    id: 2,
    creator: "@streetwear_boiz",
    title: "Heavyweight Marvel Hoodie Details ✨",
    likes: "89.2K",
    productName: "Marvel Hero Hoodie",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80",
    slug: "marvel-hero-hoodie",
  },
  {
    id: 3,
    creator: "@tokyo_vibes",
    title: "Neon Cyber Drop Unboxing 📦",
    likes: "34.1K",
    productName: "Neon Tokyo Hoodie",
    price: "₹2,299",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    slug: "neon-tokyo-hoodie",
  },
  {
    id: 4,
    creator: "@cargo_fits",
    title: "6-Pocket Utility Styling 👖",
    likes: "61.5K",
    productName: "Street Cargo Pants",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=800&q=80",
    slug: "street-cargo-pants",
  },
];

export function ReelsCarousel() {
  const [activeReel, setActiveReel] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
            VIRAL ON TIKTOK & REELS
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            TRIBE FIT CHECKS 🎬
          </h2>
        </div>
        <Link href="/lookbook">
          <Button variant="outline" className="rounded-full border-primary/20 hover:bg-primary/10">
            View All Fits
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {REELS.map((reel) => (
          <motion.div
            key={reel.id}
            whileHover={{ y: -6 }}
            className="relative aspect-[9/16] rounded-3xl overflow-hidden group shadow-xl bg-black"
          >
            <Image
              src={reel.image}
              alt={reel.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-semibold text-white/90">
              <span className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                {reel.creator}
              </span>
              <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" />
                {reel.likes}
              </span>
            </div>

            <button
              onClick={() => setActiveReel(reel.id)}
              className="absolute inset-0 m-auto h-12 w-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
              aria-label={`Play reel: ${reel.title}`}
            >
              <Play className="h-6 w-6 fill-white ml-0.5" />
            </button>

            <div className="absolute bottom-4 left-4 right-4 text-white space-y-2">
              <p className="text-xs font-medium line-clamp-2">{reel.title}</p>
              <div className="flex items-center justify-between pt-1">
                <div>
                  <p className="text-xs font-bold truncate max-w-[110px]">{reel.productName}</p>
                  <p className="text-xs text-pink-300 font-extrabold">{reel.price}</p>
                </div>
                <Link href={`/products/${reel.slug}`}>
                  <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-xs px-3 h-8">
                    <ShoppingBag className="h-3.5 w-3.5 mr-1" />
                    Fit
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
