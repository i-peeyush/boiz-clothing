"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistStore {
  productIds: string[];
  add: (productId: string) => void;
  remove: (productId: string) => void;
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      productIds: [],
      add: (productId) =>
        set((s) => ({
          productIds: s.productIds.includes(productId)
            ? s.productIds
            : [...s.productIds, productId],
        })),
      remove: (productId) =>
        set((s) => ({
          productIds: s.productIds.filter((id) => id !== productId),
        })),
      toggle: (productId) => {
        if (get().has(productId)) get().remove(productId);
        else get().add(productId);
      },
      has: (productId) => get().productIds.includes(productId),
    }),
    { name: "boiz-wishlist" }
  )
);
