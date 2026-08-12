"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const lookbookItems = [
  {
    id: 1,
    title: "NEON TOKYO DROP",
    category: "Cyberpunk Streetwear",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    slug: "anime",
    gridClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    title: "VINTAGE WASH",
    category: "Retro Oversized Fit",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80",
    slug: "vintage",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    title: "MILITARY UTILITY",
    category: "Cargo & Outerwear",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    slug: "street",
    gridClass: "md:col-span-1 md:row-span-2",
  },
  {
    id: 4,
    title: "TRIBE BASICS",
    category: "Summer Drop",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    slug: "gen-z",
    gridClass: "md:col-span-1 md:row-span-1",
  },
];

export function Lookbook() {
  return (
    <section className="py-20 bg-background" aria-labelledby="lookbook-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 border-b pb-6 sm:flex-row">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Summer 2026
            </span>
            <h2
              id="lookbook-heading"
              className="font-display text-4xl font-black uppercase tracking-tight sm:text-5xl"
            >
              BOIZ Lookbook
            </h2>
          </div>
          <Link href="/shop">
            <Button variant="outline">View All Fits</Button>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 grid-cols-1 md:grid-cols-3 md:grid-rows-2">
          {lookbookItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`relative overflow-hidden rounded-3xl group bg-muted aspect-[3/4] md:aspect-auto ${item.gridClass}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8 text-white">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight mt-1">
                  {item.title}
                </h3>
                <Link href={`/collections/${item.slug}`} className="mt-4 inline-block">
                  <Button variant="glass" size="sm">
                    Explore Collection
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
