import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

interface CompareState {
  items: string[];
  maxItems: number;
  addItem: (productId: string) => void;
  add: (productId: string) => void;
  removeItem: (productId: string) => void;
  remove: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  has: (productId: string) => boolean;
  toggle: (productId: string) => void;
  clearCompare: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      maxItems: 4,

      addItem: (productId) => {
        if (get().items.length >= get().maxItems) return;
        if (!get().items.includes(productId)) {
          set({ items: [...get().items, productId] });
        }
      },
      add: (productId) => get().addItem(productId),

      removeItem: (productId) => {
        set({ items: get().items.filter((id) => id !== productId) });
      },
      remove: (productId) => get().removeItem(productId),

      isInCompare: (productId) => get().items.includes(productId),
      has: (productId) => get().isInCompare(productId),

      toggle: (productId) => {
        if (get().isInCompare(productId)) {
          get().removeItem(productId);
        } else {
          get().addItem(productId);
        }
      },

      clearCompare: () => set({ items: [] }),
    }),
    {
      name: "compare-storage",
    }
  )
);