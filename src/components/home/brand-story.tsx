"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function BrandStory() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="brand-story">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Our Tribe
            </span>
            <h2
              id="brand-story"
              className="mt-2 font-display text-4xl font-black uppercase tracking-tight"
            >
              Why BOIZ?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              BOIZ isn&apos;t just clothing — it&apos;s a movement. Born from
              street culture and shaped by Gen Z energy, we create premium
              streetwear that lets you express who you are. Bold graphics,
              oversized fits, limited drops — everything designed for the
              culture.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Premium quality materials",
                "Limited edition drops",
                "Culture-first design",
                "Sustainable packaging",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about">
              <Button className="mt-8" variant="outline">
                Our Story
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-6xl font-black text-white/20">
                BOIZ
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
