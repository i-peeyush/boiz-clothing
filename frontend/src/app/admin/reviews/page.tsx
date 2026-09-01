"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/lib/api";
import { Star, Trash2, CheckCircle, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminReviewsPage() {
  const queryClient = useQueryClient();

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: async () => {
      try {
        const res = await adminApi.getReviews();
        return (res as any[]) || [];
      } catch {
        return [];
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      return adminApi.deleteReview(reviewId);
    },
    onSuccess: () => {
      toast.success("Review deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to delete review");
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Review Moderation
        </h1>
        <p className="text-sm text-muted-foreground">
          Moderate customer product ratings, verified buyer badges, and uploaded fit photos.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/40 text-xs font-bold uppercase text-muted-foreground">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Author & Rating</th>
              <th className="px-6 py-4">Review Details</th>
              <th className="px-6 py-4">Helpful Votes</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">
                  Loading reviews...
                </td>
              </tr>
            ) : reviews.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">
                  No customer reviews found.
                </td>
              </tr>
            ) : (
              reviews.map((rev: any) => (
                <tr key={rev.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-foreground">{rev.product?.name || "Product"}</div>
                    <div className="font-mono text-xs text-muted-foreground">{rev.product?.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      {rev.user?.firstName || "Customer"} {rev.user?.lastName || ""}
                    </div>
                    <div className="mt-1 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${
                            s <= rev.rating ? "fill-amber-400 text-amber-400" : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-sm">
                    {rev.title && <div className="font-bold text-xs">{rev.title}</div>}
                    <div className="text-xs text-muted-foreground line-clamp-2">{rev.content}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-semibold">{rev.helpfulCount || 0} votes</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteMutation.mutate(rev.id)}
                      disabled={deleteMutation.isPending}
                      className="rounded-lg h-8 px-2.5 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
