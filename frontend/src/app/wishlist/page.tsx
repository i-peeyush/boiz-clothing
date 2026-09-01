"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";
import { productsApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export default function WishlistPage() {
  const { items, removeItem, isInWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);

  const { data: products } = useQuery({
    queryKey: ["wishlist-products", items],
    queryFn: async () => {
      if (items.length === 0) return [];
      const results = await Promise.all(
        items.map(id => productsApi.getById(id).catch(() => null))
      );
      return results.filter(Boolean);
    },
    enabled: items.length > 0,
  });

  const handleAddToCart = (product: any) => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.price),
      image: product.images[0]?.url ?? "/placeholder-product.jpg",
      quantity: 1,
    } as any);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl font-black uppercase tracking-tight mb-8"
      >
        Wishlist ({items.length})
      </motion.h1>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center min-h-[60vh] text-center"
        >
          <Heart className="h-24 w-24 text-muted-foreground/50" />
          <h2 className="mt-6 text-2xl font-bold">Your wishlist is empty</h2>
          <p className="mt-2 text-muted-foreground">Save items you love for later.</p>
          <Link href="/shop">
            <Button className="mt-6" size="lg">
              <ShoppingBag className="h-5 w-5 mr-2" />
              Start Shopping
            </Button>
          </Link>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {(products as any[])?.map((product: any, i: number) => (
            product && (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-3xl bg-muted">
                  <button
                    onClick={() => removeItem(product.id)}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-red-500 hover:scale-110"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <Link href={`/products/${product.slug}`}>
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <Image
                        src={product.images[0]?.url ?? "/placeholder-product.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                  </Link>

                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0">
                    <Button
                      size="sm"
                      variant="glass"
                      className="w-full"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </Button>
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-semibold leading-tight transition-colors hover:text-primary">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">
                      {formatPrice(Number(product.price))}
                    </span>
                    {product.compareAtPrice && Number(product.compareAtPrice) > 0 && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(Number(product.compareAtPrice))}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          ))}
        </motion.div>
      )}
    </div>
  );
}