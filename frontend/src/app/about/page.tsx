"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Flame, ShieldCheck, Zap, Users, Sparkles, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: Flame,
      title: "Culture First",
      desc: "We don't follow trends; we create urban culture for modern youth.",
    },
    {
      icon: ShieldCheck,
      title: "Heavyweight Quality",
      desc: "240+ GSM bio-washed French terry cotton engineered to outlast every wash.",
    },
    {
      icon: Zap,
      title: "Limited Drops",
      desc: "Numbered limited edition releases designed to keep your fit exclusive.",
    },
    {
      icon: Users,
      title: "Tribe Owned",
      desc: "Built by Gen Z for Gen Z. Our community dictates every new release.",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary"
          >
            <Sparkles className="h-4 w-4" /> The BOIZ Manifesto
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-5xl font-black uppercase tracking-tight sm:text-7xl lg:text-8xl"
          >
            FIND YOUR <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">TRIBE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            BOIZ Clothing is more than an e-commerce brand. It&apos;s a movement dedicated to self-expression, oversized fits, anime culture, and unapologetic street aesthetic.
          </motion.p>
        </div>
      </section>

      {/* Brand Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-primary">WHO WE ARE</span>
            <h2 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Streetwear Engineered Without Compromise
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2024, BOIZ was born out of frustration with generic fast fashion. We wanted heavyweight tees with perfect drop shoulders, boxy silhouettes, and prints that don&apos;t peel off after two washes.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every drop is conceptualized in-house, combining anime nostalgia, urban graffiti, and Gen Z energy into wearable art pieces.
            </p>
            <div className="pt-4">
              <Link href="/shop">
                <Button size="lg" className="rounded-full font-bold uppercase tracking-wider">
                  Explore Latest Drops
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[450px] overflow-hidden rounded-3xl border border-border shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80"
              alt="BOIZ Culture"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-display text-xl font-bold uppercase">Built For The Culture</p>
              <p className="text-sm text-gray-300">Over 50,000+ tribe members worldwide.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-card py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Our Core Pillars
            </h2>
            <p className="mt-2 text-muted-foreground">What sets BOIZ Clothing apart from the crowd.</p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-3xl border border-border/50 bg-background p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-bold text-lg">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
