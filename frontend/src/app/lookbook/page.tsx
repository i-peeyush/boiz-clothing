"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Sparkles, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";

const fits = [
  {
    id: "fit-tribe",
    title: "THE TRIBE FIT",
    subtitle: "Complete BOIZ Tribe streetwear bundle & save ₹400 automatically.",
    discount: 400,
    items: [
      {
        id: "p1",
        name: "BOIZ Oversized Tribe Tee",
        price: 1299,
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: "p2",
        name: "Street Cargo Pants",
        price: 1899,
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: "p3",
        name: "BOIZ Essential Cap",
        price: 699,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
        sizes: ["ONE SIZE"],
      },
    ],
  },
];

export default function LookbookPage() {
  const addItem = useCartStore((s) => s.addItem);
  const [selectedTeeSize, setSelectedTeeSize] = useState("M");
  const [selectedCargoSize, setSelectedCargoSize] = useState("M");

  const fit = fits[0];
  const originalTotal = fit.items.reduce((acc, item) => acc + item.price, 0);
  const bundlePrice = originalTotal - fit.discount;

  const handleBuyEntireFit = () => {
    fit.items.forEach((item) => {
      addItem({
        productId: item.id,
        name: item.name,
        slug: item.id,
        price: item.price,
        image: item.image,
        quantity: 1,
        size: item.name.includes("Tee") ? selectedTeeSize : selectedCargoSize,
      } as any);
    });
    toast.success("Entire Tribe Fit added to cart with ₹400 discount!");
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="bg-gradient-to-b from-primary/10 via-background to-background py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">CURATED STYLES</span>
          <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
            SHOP THE FIT
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Grab complete curated streetwear bundles and save automatically.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Bundle Items Grid */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-4">
            {fit.items.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-3xl border border-border bg-card">
                <div className="h-64 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <p className="font-bold text-xs line-clamp-1">{item.name}</p>
                  <p className="text-sm font-black text-primary mt-1">{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bundle Checkout Card */}
          <div className="lg:col-span-5 rounded-3xl border border-border/80 bg-card p-8 shadow-2xl space-y-6">
            <h2 className="font-display text-2xl font-black uppercase text-primary">{fit.title}</h2>
            <p className="text-sm text-muted-foreground">{fit.subtitle}</p>

            <div className="space-y-4 pt-4 border-t border-border">
              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground">TEE SIZE</label>
                <div className="mt-2 flex gap-2">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedTeeSize(sz)}
                      className={`h-10 w-10 rounded-xl font-bold text-xs transition-all ${
                        selectedTeeSize === sz
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-background hover:border-primary"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground">CARGO PANTS SIZE</label>
                <div className="mt-2 flex gap-2">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedCargoSize(sz)}
                      className={`h-10 w-10 rounded-xl font-bold text-xs transition-all ${
                        selectedCargoSize === sz
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-background hover:border-primary"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Bundle Total</span>
                  <span className="line-through">{formatPrice(originalTotal)}</span>
                </div>
                <div className="flex justify-between font-bold text-green-600">
                  <span>Bundle Discount</span>
                  <span>-{formatPrice(fit.discount)}</span>
                </div>
                <div className="flex justify-between text-2xl font-black text-primary border-t pt-2">
                  <span>Bundle Price</span>
                  <span>{formatPrice(bundlePrice)}</span>
                </div>
              </div>

              <Button
                onClick={handleBuyEntireFit}
                size="lg"
                className="w-full gap-2 rounded-full font-bold uppercase text-base h-14"
              >
                <ShoppingBag className="h-5 w-5" /> Buy Entire Fit
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
