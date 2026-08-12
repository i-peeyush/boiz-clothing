"use client";

import { useWishlistStore } from "@/store/wishlist-store";
import { useEffect, useState } from "react";
import { getProducts } from "@/lib/actions/products";
import { ProductCard } from "@/components/shop/product-card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  const productIds = useWishlistStore((s) => s.productIds);
  const [products, setProducts] = useState<Awaited<ReturnType<typeof getProducts>>>([]);

  useEffect(() => {
    getProducts({ limit: 100 }).then((all) => {
      setProducts(all.filter((p) => productIds.includes(p.id)));
    });
  }, [productIds]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black uppercase">Wishlist</h1>

      {products.length === 0 ? (
        <div className="py-24 text-center">
          <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">Your wishlist is empty</p>
          <Link href="/shop">
            <Button className="mt-4">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
