"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Share2,
  ShoppingBag,
  Star,
  Minus,
  Plus,
  Ruler,
  Instagram,
  Pin,
  GitCompare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCompareStore } from "@/store/compare-store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { getSizeRecommendation } from "@/lib/actions/reviews";
import { ARTryOn } from "./ar-tryon";

type Product = NonNullable<Awaited<ReturnType<typeof import("@/lib/actions/products").getProductBySlug>>>;

export function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.variants[0]?.size ?? "M"
  );
  const [selectedColor, setSelectedColor] = useState(
    product.variants[0]?.color ?? "Black"
  );
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const addCompare = useCompareStore((s) => s.add);
  const hasCompare = useCompareStore((s) => s.has);

  const sizes = [...new Set(product.variants.map((v) => v.size))];
  const colors = [...new Set(product.variants.map((v) => v.color))];
  const mainImage = product.images[selectedImage]?.url ?? "/placeholder-product.jpg";

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.price),
      image: mainImage,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    toast.success("Added to cart!");
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    }
  };

  const handleSizeRecommend = async () => {
    const size = await getSizeRecommendation(product.id, 175, 70);
    if (size) {
      setSelectedSize(size);
      toast.success(`Recommended size: ${size}`);
    }
  };

  const tabs = [
    { id: "description", label: "Description" },
    { id: "features", label: "Features" },
    { id: "material", label: "Material & Care" },
    { id: "delivery", label: "Delivery" },
    { id: "reviews", label: `Reviews (${product.reviewCount})` },
    { id: "faqs", label: "FAQs" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link>
        {" / "}
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        {" / "}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <div
            className={cn(
              "relative aspect-[3/4] overflow-hidden rounded-3xl bg-muted",
              zoom && "cursor-zoom-in"
            )}
            onClick={() => setZoom(!zoom)}
          >
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className={cn(
                "object-cover transition-transform duration-300",
                zoom && "scale-150"
              )}
              priority
            />
            {product.isLimitedEdition && (
              <span className="absolute left-4 top-4 rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase">
                Limited Edition
              </span>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {product.images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setSelectedImage(i)}
                className={cn(
                  "relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                  selectedImage === i
                    ? "border-primary"
                    : "border-transparent opacity-70 hover:opacity-100"
                )}
                aria-label={`View image ${i + 1}`}
              >
                <Image src={img.url} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>

          {product.videos.length > 0 && (
            <video
              controls
              className="w-full rounded-3xl"
              poster={mainImage}
            >
              <source src={product.videos[0].url} type="video/mp4" />
            </video>
          )}
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            {product.reviewCount > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < Math.round(product.averageRating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted"
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.averageRating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>
            )}

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">
                {formatPrice(Number(product.price))}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(Number(product.compareAtPrice))}
                </span>
              )}
            </div>

            {product.shortDescription && (
              <p className="mt-4 text-muted-foreground">
                {product.shortDescription}
              </p>
            )}

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold">Size</label>
                <button
                  onClick={handleSizeRecommend}
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <Ruler className="h-3 w-3" />
                  AI Size Guide
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "min-w-[3rem] rounded-xl border px-4 py-2 text-sm font-medium transition-all",
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "hover:border-primary"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm font-bold">Color</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "rounded-xl border px-4 py-2 text-sm font-medium transition-all",
                      selectedColor === color
                        ? "border-primary bg-primary/10 text-primary"
                        : "hover:border-primary"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm font-bold">Quantity</label>
              <div className="mt-2 flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <p className="mt-4 text-sm">
              {product.stock > 0 ? (
                <span className="text-green-600">
                  In stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-destructive">Out of stock</span>
              )}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
              >
                <ShoppingBag className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={cn("h-5 w-5", isWishlisted && "fill-red-500 text-red-500")} />
              </Button>
              <Button size="lg" variant="outline" onClick={handleShare} aria-label="Share product">
                <Share2 className="h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  addCompare(product.id);
                  toast.success("Added to compare");
                }}
                aria-label="Compare product"
              >
                <GitCompare className={cn("h-5 w-5", hasCompare(product.id) && "text-primary")} />
              </Button>
            </div>

            <div className="mt-4">
              <ARTryOn productName={product.name} productImage={mainImage} />
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href={`https://www.instagram.com/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
              >
                <Instagram className="h-4 w-4" /> Share
              </a>
              <a
                href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
              >
                <Pin className="h-4 w-4" /> Pin
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-16">
        <div className="flex gap-1 overflow-x-auto border-b" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "shrink-0 px-4 py-3 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="py-8" role="tabpanel">
          {activeTab === "description" && (
            <div className="prose max-w-none text-muted-foreground">
              {product.description}
            </div>
          )}
          {activeTab === "features" && (
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          )}
          {activeTab === "material" && (
            <div className="space-y-4 text-sm text-muted-foreground">
              {product.material && <p><strong>Material:</strong> {product.material}</p>}
              {product.washInstructions && <p><strong>Wash:</strong> {product.washInstructions}</p>}
            </div>
          )}
          {activeTab === "delivery" && (
            <p className="text-sm text-muted-foreground">
              {product.deliveryInfo ?? "Free shipping on orders above ₹999. Delivery in 3-7 business days."}
            </p>
          )}
          {activeTab === "reviews" && (
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="rounded-2xl border p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    {review.isVerified && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">
                        Verified
                      </span>
                    )}
                  </div>
                  {review.title && <p className="mt-2 font-medium">{review.title}</p>}
                  <p className="mt-1 text-sm text-muted-foreground">{review.content}</p>
                  <p className="mt-2 text-xs font-medium">
                    {review.user.firstName} {review.user.lastName?.[0]}.
                  </p>
                </div>
              ))}
              {product.reviews.length === 0 && (
                <p className="text-muted-foreground">No reviews yet. Be the first!</p>
              )}
            </div>
          )}
          {activeTab === "faqs" && (
            <div className="space-y-4">
              {product.faqs.map((faq) => (
                <div key={faq.id}>
                  <p className="font-medium">{faq.question}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
