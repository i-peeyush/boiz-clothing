import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "id" | "createdAt" | "updatedAt">) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getItemCount: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) => {
        const existingIndex = get().items.findIndex(
          (i) =>
            i.productId === item.productId &&
            i.size === item.size &&
            i.color === item.color
        );

        if (existingIndex >= 0) {
          const newItems = [...get().items];
          newItems[existingIndex].quantity += item.quantity;
          set({ items: newItems });
        } else {
          const newItem: CartItem = {
            ...item,
            id: `${item.productId}-${item.size || ""}-${item.color || ""}-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          set({ items: [...get().items, newItem] });
        }
      },

      removeItem: (productIdOrId, size, color) => {
        set({
          items: get().items.filter((i) => {
            if (i.id === productIdOrId) return false;
            if (i.productId === productIdOrId) {
              if (size === undefined && color === undefined) return false;
              if (i.size === size && i.color === color) return false;
            }
            return true;
          }),
        });
      },

      updateQuantity: (productIdOrId, quantity, size, color) => {
        if (quantity <= 0) {
          get().removeItem(productIdOrId, size, color);
          return;
        }

        set({
          items: get().items.map((i) => {
            const matchesId = i.id === productIdOrId;
            const matchesProduct =
              i.productId === productIdOrId &&
              (size === undefined || i.size === size) &&
              (color === undefined || i.color === color);

            if (matchesId || matchesProduct) {
              return { ...i, quantity, updatedAt: new Date().toISOString() };
            }
            return i;
          }),
        });
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      getItemCount: () => get().getTotalItems(),
      getSubtotal: () =>
        get().items.reduce((sum, item: any) => sum + (item.price || item.product?.price || 0) * item.quantity, 0),
    }),
    {
      name: "cart-storage",
    }
  )
);