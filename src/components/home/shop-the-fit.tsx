"use client";

import { useState } from "react";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import { Check, ShoppingBag } from "lucide-react";

const outfitItems = [
  {
    id: "boiz-oversized-tribe-tee",
    productId: "boiz-oversized-tribe-tee", // matches seed DB
    name: "BOIZ Oversized Tribe Tee",
    price: 1299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    slug: "boiz-oversized-tribe-tee",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White"],
  },
  {
    id: "street-cargo-pants",
    productId: "street-cargo-pants", // matches seed DB
    name: "Street Cargo Pants",
    price: 1899,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    slug: "street-cargo-pants",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Khaki", "Black"],
  },
  {
    id: "boiz-essential-cap",
    productId: "boiz-essential-cap", // matches seed DB
    name: "BOIZ Essential Cap",
    price: 699,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
    slug: "boiz-essential-cap",
    sizes: ["One Size"],
    colors: ["Black"],
  },
];

export function ShopTheFit() {
  const addItem = useCartStore((s) => s.addItem);
  const [teeSize, setTeeSize] = useState("M");
  const [cargoSize, setCargoSize] = useState("M");
  const [outfitAdded, setOutfitAdded] = useState(false);

  const bundleTotal = outfitItems.reduce((sum, item) => sum + item.price, 0);
  const bundleDiscount = 400; // special ₹400 discount for outfit purchase
  const finalBundlePrice = bundleTotal - bundleDiscount;

  const handleAddOutfit = () => {
    outfitItems.forEach((item) => {
      let size = "One Size";
      if (item.id === "boiz-oversized-tribe-tee") size = teeSize;
      if (item.id === "street-cargo-pants") size = cargoSize;

      addItem({
        productId: item.productId,
        name: item.name,
        slug: item.slug,
        price: item.price,
        image: item.image,
        quantity: 1,
        size,
        color: item.colors[0] ?? "Black",
      });
    });

    setOutfitAdded(true);
    toast.success("Tribe Outfit added to cart with ₹400 Bundle Discount!");
    setTimeout(() => setOutfitAdded(false), 2000);
  };

  return (
    <section className="py-20 bg-muted/30" aria-labelledby="shop-fit-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Curated Styles
          </span>
          <h2
            id="shop-fit-heading"
            className="font-display text-4xl font-black uppercase mt-2"
          >
            Shop the Fit
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Grab the complete BOIZ Tribe streetwear bundle and save ₹400 automatically.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-3 gap-4">
            {outfitItems.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-3xl bg-muted aspect-[3/4] border group"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                  <p className="text-xs font-bold truncate">{item.name}</p>
                  <p className="text-xs text-accent font-semibold">{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-card border p-6 md:p-8 space-y-6">
            <h3 className="font-display text-2xl font-black uppercase tracking-tight text-gradient">
              THE TRIBE FIT
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex justify-between">
                  <span>Tee Size ({teeSize})</span>
                  <span className="text-primary">Oversized</span>
                </label>
                <div className="flex gap-2">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setTeeSize(sz)}
                      className={`h-9 w-9 rounded-xl text-xs font-bold border transition-all ${
                        teeSize === sz
                          ? "bg-primary text-primary-foreground border-primary"
                          : "hover:border-primary/50"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Cargo Pants Size ({cargoSize})
                </label>
                <div className="flex gap-2">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setCargoSize(sz)}
                      className={`h-9 w-9 rounded-xl text-xs font-bold border transition-all ${
                        cargoSize === sz
                          ? "bg-primary text-primary-foreground border-primary"
                          : "hover:border-primary/50"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground line-through">
                <span>Bundle Total</span>
                <span>{formatPrice(bundleTotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600 font-semibold">
                <span>Bundle Discount</span>
                <span>-{formatPrice(bundleDiscount)}</span>
              </div>
              <div className="flex justify-between text-xl font-black">
                <span>Bundle Price</span>
                <span className="text-primary">{formatPrice(finalBundlePrice)}</span>
              </div>
            </div>

            <Button
              onClick={handleAddOutfit}
              size="lg"
              className="w-full"
              disabled={outfitAdded}
            >
              {outfitAdded ? (
                <>
                  <Check className="h-5 w-5 mr-2" /> Outfit Added!
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5 mr-2" /> Buy Entire Fit
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
