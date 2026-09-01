"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, Youtube, Facebook, Twitter, Linkedin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSubscribeNewsletter } from "@/hooks/useApi";
import { formatPrice } from "@/lib/utils";

const footerLinks = {
  Shop: [
    { href: "/shop", label: "All Products" },
    { href: "/collections/new-drops", label: "New Drops" },
    { href: "/collections/best-sellers", label: "Best Sellers" },
    { href: "/collections/limited-edition", label: "Limited Edition" },
    { href: "/lookbook", label: "Shop The Fit" },
  ],
  Collections: [
    { href: "/collections/anime", label: "Anime" },
    { href: "/collections/marvel", label: "Marvel" },
    { href: "/collections/street", label: "Street" },
    { href: "/collections/vintage", label: "Vintage" },
  ],
  Support: [
    { href: "/contact", label: "Contact" },
    { href: "/faqs", label: "FAQs" },
    { href: "/size-guide", label: "Size & Fit Guide" },
    { href: "/track-order", label: "Track Order" },
    { href: "/shipping", label: "Shipping Policy" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/store-locator", label: "Store Locator" },
    { href: "/careers", label: "Careers" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export function Footer({ settings }: { settings: any }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const subscribeMutation = useSubscribeNewsletter();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    try {
      await subscribeMutation.mutateAsync(email);
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  const socials = [
    { href: settings?.instagramUrl, icon: Instagram, label: "Instagram" },
    { href: settings?.youtubeUrl, icon: Youtube, label: "YouTube" },
    { href: settings?.facebookUrl, icon: Facebook, label: "Facebook" },
    { href: settings?.twitterUrl, icon: Twitter, label: "Twitter" },
    { href: settings?.linkedinUrl, icon: Linkedin, label: "LinkedIn" },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-border bg-card" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Image src="/logo.svg" alt="BOIZ Clothing" width={120} height={40} />
            <p className="mt-4 text-lg font-semibold text-primary">
              {settings?.tagline ?? "Find Your Tribe."}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Bold streetwear for Gen Z. Find your tribe with premium fits,
              limited drops, and culture-first collections.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-bold">{title}</h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-primary/5 p-8">
          <h3 className="text-xl font-bold">Join the Tribe</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Get early access to drops, exclusive coupons, and style inspo.
          </p>
          <div className="mt-4 max-w-md">
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                aria-label="Email for newsletter"
                className="rounded-full bg-background/50"
                disabled={status === "loading"}
              />
              <Button type="submit" variant="accent" className="shrink-0" disabled={status === "loading"}>
                {status === "loading" ? "..." : status === "success" ? "Subscribed!" : "Join"}
              </Button>
            </form>
            {status === "success" && (
              <p className="mt-2 text-sm text-green-600">Thanks for subscribing!</p>
            )}
            {status === "error" && (
              <p className="mt-2 text-sm text-red-600">Something went wrong. Please try again.</p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {settings?.siteName ?? "BOIZ Clothing"}. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary">Privacy</Link>
            <Link href="/terms" className="hover:text-primary">Terms</Link>
            <Link href="/refunds" className="hover:text-primary">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}