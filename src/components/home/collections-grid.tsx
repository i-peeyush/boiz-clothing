"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

interface Collection {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  isLimited?: boolean;
}

export function CollectionsGrid({ collections }: { collections: Collection[] }) {
  const gradients = [
    "from-blue-600 to-pink-300",
    "from-indigo-600 to-purple-400",
    "from-sky-500 to-rose-300",
    "from-blue-800 to-pink-200",
  ];

  return (
    <section className="py-16 md:py-24" aria-labelledby="collections-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="collections-heading"
          className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl"
        >
          Collections
        </h2>
        <p className="mt-2 text-muted-foreground">
          Curated drops for every vibe
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection, i) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={`/collections/${collection.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl"
              >
                {collection.image ? (
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div
                    className={`h-full w-full bg-gradient-to-br ${gradients[i % gradients.length]}`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  {collection.isLimited && (
                    <span className="mb-2 inline-block rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase">
                      Limited
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white">
                    {collection.name}
                  </h3>
                  {collection.description && (
                    <p className="mt-1 text-sm text-white/70 line-clamp-2">
                      {collection.description}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
