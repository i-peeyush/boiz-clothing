"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  title?: string | null;
  subtitle?: string | null;
  ctaText?: string | null;
  ctaLink?: string | null;
  videoUrl?: string | null;
}

export function HeroSection({
  title = "FIND YOUR TRIBE",
  subtitle = "Bold streetwear drops for the culture. Limited editions. Premium fits.",
  ctaText = "SHOP NOW",
  ctaLink = "/shop",
  videoUrl,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    const chars = titleRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { y: 100, opacity: 0, rotateX: -90 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: "back.out(1.7)",
      }
    );

    gsap.to(".hero-float", {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5,
    });
  }, [title]);

  const words = (title ?? "").split(" ");

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[90vh] items-center overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0">
        {videoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            poster="/hero-poster.jpg"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-primary via-primary/80 to-accent/60" />
        )}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="hero-float absolute left-[10%] top-[20%] h-20 w-20 rounded-full bg-accent/30 blur-2xl" />
      <div className="hero-float absolute right-[15%] bottom-[30%] h-32 w-32 rounded-full bg-primary/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          NEW DROP LIVE
        </motion.div>

        <h1
          ref={titleRef}
          className="max-w-4xl font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-7xl lg:text-8xl"
          style={{ perspective: "1000px" }}
        >
          {words.map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden">
              {word.split("").map((char, ci) => (
                <span key={ci} className="char inline-block">
                  {char}
                </span>
              ))}
              {wi < words.length - 1 && (
                <span className="char inline-block">&nbsp;</span>
              )}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link href={ctaLink ?? "/shop"}>
            <Button size="lg" variant="accent" className="group">
              {ctaText}
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/collections/new-drops">
            <Button size="lg" variant="glass">
              <Play className="h-4 w-4" />
              NEW DROP
            </Button>
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="h-12 w-7 rounded-full border-2 border-white/50 p-1"
        >
          <div className="h-2 w-full rounded-full bg-white/80" />
        </motion.div>
      </div>
    </section>
  );
}
