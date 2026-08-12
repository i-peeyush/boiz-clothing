"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CompareStore {
  productIds: string[];
  add: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  has: (productId: string) => boolean;
}

const MAX_COMPARE = 4;

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      productIds: [],
      add: (productId) =>
        set((s) => {
          if (s.productIds.includes(productId)) return s;
          if (s.productIds.length >= MAX_COMPARE) {
            return { productIds: [...s.productIds.slice(1), productId] };
          }
          return { productIds: [...s.productIds, productId] };
        }),
      remove: (productId) =>
        set((s) => ({
          productIds: s.productIds.filter((id) => id !== productId),
        })),
      clear: () => set({ productIds: [] }),
      has: (productId) => get().productIds.includes(productId),
    }),
    { name: "boiz-compare" }
  )
);
