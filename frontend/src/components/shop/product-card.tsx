"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: unknown;
    compareAtPrice?: unknown;
    averageRating: number;
    reviewCount: number;
    isNewDrop?: boolean;
    isLimitedEdition?: boolean;
    images: { url: string; alt?: string | null }[];
  };
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const addItem = useCartStore((s) => s.addItem);

  const image = product.images[0]?.url ?? "/placeholder-product.jpg";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-3xl bg-muted">
        {product.isNewDrop && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase text-primary-foreground">
            New Drop
          </span>
        )}
        {product.isLimitedEdition && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase text-accent-foreground">
            Limited
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            "absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all hover:scale-110",
            isWishlisted && "text-red-500"
          )}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
        </button>

        <Link href={`/products/${product.slug}`}>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={image}
              alt={product.images[0]?.alt ?? product.name}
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
            onClick={() =>
              addItem({
                productId: product.id,
                name: product.name,
                slug: product.slug,
                price: Number(product.price),
                image,
                quantity: 1,
              } as any)
            }
          >
            <ShoppingBag className="h-4 w-4" />
            Quick Add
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
          {Number(product.compareAtPrice) > 0 && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(Number(product.compareAtPrice))}
            </span>
          )}
        </div>
        {product.reviewCount > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            {product.averageRating.toFixed(1)} ({product.reviewCount})
          </div>
        )}
      </div>
    </motion.article>
  );
}
