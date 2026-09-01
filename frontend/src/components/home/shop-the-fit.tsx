"use client";

import { useState } from "react";
import { ShoppingBag, Check, Sparkles } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";

const OUTFITS = [
  {
    id: "fit-1",
    title: "TOKYO CYBERPUNK FIT",
    description: "Complete 3-piece look: Neon Tokyo Hoodie + Utility Cargo + Essential Cap",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    totalPrice: 4897,
    bundlePrice: 4299,
    items: [
      { id: "1", name: "Neon Tokyo Hoodie", price: 2299, size: "L" },
      { id: "2", name: "Street Cargo Pants", price: 1899, size: "M" },
      { id: "3", name: "BOIZ Essential Cap", price: 699, size: "One Size" },
    ],
  },
  {
    id: "fit-2",
    title: "TRIBE OVERSIZED STREET FIT",
    description: "BOIZ Tribe Tee + Cargo Pants + Cap bundle",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    totalPrice: 3897,
    bundlePrice: 3399,
    items: [
      { id: "1", name: "BOIZ Oversized Tribe Tee", price: 1299, size: "L" },
      { id: "2", name: "Street Cargo Pants", price: 1899, size: "M" },
      { id: "3", name: "BOIZ Essential Cap", price: 699, size: "One Size" },
    ],
  },
];

export function ShopTheFit() {
  const [activeOutfit, setActiveOutfit] = useState(OUTFITS[0]);
  const addItem = useCartStore((s) => s.addItem);

  const handleBuyOutfit = () => {
    activeOutfit.items.forEach((item) => {
      addItem({
        userId: null,
        sessionId: null,
        productId: item.id,
        product: {
          id: item.id,
          name: item.name,
          slug: item.name.toLowerCase().replace(/\s+/g, "-"),
          price: item.price,
          images: [{ url: activeOutfit.image, alt: item.name }],
        } as any,
        quantity: 1,
        size: item.size,
        color: "Black",
      });
    });
    toast.success(`Added complete '${activeOutfit.title}' outfit bundle to cart!`);
  };

  return (
    <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <div className="relative w-full lg:w-1/2 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={activeOutfit.image}
            alt={activeOutfit.title}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider">
            Shop The Fit Bundle
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-pink-400 uppercase tracking-widest">
              <Sparkles className="h-4 w-4" />
              STYLING BY BOIZ CREATIVE LAB
            </div>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight uppercase">
              {activeOutfit.title}
            </h2>
            <p className="mt-2 text-stone-400 text-sm">{activeOutfit.description}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
              INCLUDED ITEMS:
            </p>
            {activeOutfit.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between bg-stone-800/80 p-3 rounded-xl border border-stone-700">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm font-semibold text-stone-200">{item.name}</span>
                  <span className="text-xs text-stone-400">({item.size})</span>
                </div>
                <span className="text-sm font-bold text-pink-300">₹{item.price}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-stone-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-black text-white">₹{activeOutfit.bundlePrice}</span>
                <span className="text-sm line-through text-stone-500">₹{activeOutfit.totalPrice}</span>
              </div>
              <p className="text-xs font-bold text-emerald-400">Save ₹{activeOutfit.totalPrice - activeOutfit.bundlePrice} instantly</p>
            </div>

            <Button
              onClick={handleBuyOutfit}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl px-8 shadow-xl hover:scale-105 transition-all duration-300"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              BUY ENTIRE FIT
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
