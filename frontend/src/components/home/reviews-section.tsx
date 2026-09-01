"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Arjun K.",
    text: "The oversized tees hit different. Quality is insane for the price.",
    rating: 5,
  },
  {
    name: "Priya M.",
    text: "Anime collection is fire. Already ordered 3 pieces for my crew.",
    rating: 5,
  },
  {
    name: "Rohan S.",
    text: "Fast delivery, premium packaging. BOIZ is my go-to streetwear brand.",
    rating: 5,
  },
  {
    name: "Neha T.",
    text: "The cargo pants fit perfectly. Love the minimal aesthetic.",
    rating: 4,
  },
];

export function ReviewsSection() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="reviews-heading"
          className="text-center font-display text-3xl font-black uppercase tracking-tight sm:text-4xl"
        >
          Tribe Reviews
        </h2>
        <p className="mt-2 text-center text-muted-foreground">
          Real reviews from real BOIZ
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, i) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl border border-border/50 bg-white/80 backdrop-blur-sm p-6"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              <footer className="mt-4 text-sm font-bold">{review.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}