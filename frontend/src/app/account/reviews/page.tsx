"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, MessageSquare, CheckCircle, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccountReviewsPage() {
  const [reviews] = useState([
    {
      id: "rev-1",
      productName: "Spider Couple Oversized T-Shirt",
      productSlug: "spider-couple-oversized-t-shirt",
      rating: 5,
      title: "Insane heavy cotton quality!",
      content: "The 240 GSM fabric is thick, perfectly boxy, and the puff print detail is immaculate. Best streetwear brand in India right now.",
      date: "August 18, 2026",
      isVerified: true,
      helpfulCount: 14,
    },
    {
      id: "rev-2",
      productName: "Tokyo Cyberpunk Heavyweight Hoodie",
      productSlug: "tokyo-cyberpunk-heavyweight-hoodie",
      rating: 5,
      title: "Cozy fit and super dope colors",
      content: "Fits oversized just right without looking sloppy. Gets compliments every single time I wear it out.",
      date: "July 29, 2026",
      isVerified: true,
      helpfulCount: 8,
    },
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
            My Reviews
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Verified fit reviews and ratings you have submitted.
          </p>
        </div>
        <Link href="/shop">
          <Button variant="outline" size="sm" className="rounded-xl">
            Review More Products
          </Button>
        </Link>
      </div>

      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="rounded-2xl border bg-card p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
                <div>
                  <Link
                    href={`/product/${rev.productSlug}`}
                    className="font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                  >
                    <Package className="h-4 w-4 text-primary" />
                    {rev.productName}
                  </Link>
                  <div className="mt-1 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= rev.rating ? "fill-amber-400 text-amber-400" : "text-muted"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs font-semibold text-muted-foreground">{rev.date}</span>
                  </div>
                </div>

                {rev.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    <CheckCircle className="h-3.5 w-3.5" /> Verified Purchase
                  </span>
                )}
              </div>

              <div className="mt-4">
                <h4 className="font-bold text-sm">{rev.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{rev.content}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{rev.helpfulCount} people found this helpful</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border bg-card p-12 text-center">
          <Star className="mx-auto h-12 w-12 text-muted-foreground/40" />
          <h3 className="mt-4 font-bold">No Reviews Yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Share your thoughts on products you've bought to earn 50 Tribe Points per review!
          </p>
          <Link href="/account/orders" className="mt-6 inline-block">
            <Button className="rounded-xl font-bold">View Delivered Orders</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
