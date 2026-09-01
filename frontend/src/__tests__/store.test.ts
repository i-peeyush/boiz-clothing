import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

describe("Frontend Cart Store & Utilities", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    localStorage.clear();
  });

  it("adds items to cart and computes subtotal and total accurately", () => {
    const item = {
      productId: "prod-1",
      quantity: 2,
      size: "M",
      color: "Washed Black",
      product: {
        id: "prod-1",
        name: "Spider Couple Oversized T-Shirt",
        slug: "spider-couple-oversized-t-shirt",
        price: 1499,
      } as any,
    };

    useCartStore.getState().addItem(item as any);

    const state = useCartStore.getState();
    expect(state.items.length).toBe(1);
    expect(state.items[0].quantity).toBe(2);
    expect(state.getItemCount()).toBe(2);
    expect(state.getSubtotal()).toBe(2998);
  });

  it("updates item quantity and removes item on 0 quantity", () => {
    const item = {
      productId: "prod-2",
      quantity: 1,
      size: "L",
      color: "Neon Cyber",
      product: {
        id: "prod-2",
        name: "Tokyo Cyberpunk Heavyweight Hoodie",
        slug: "tokyo-cyberpunk-heavyweight-hoodie",
        price: 2999,
      } as any,
    };

    useCartStore.getState().addItem(item as any);
    expect(useCartStore.getState().items.length).toBe(1);

    useCartStore.getState().updateQuantity("prod-2", 3, "L", "Neon Cyber");
    expect(useCartStore.getState().items[0].quantity).toBe(3);
    expect(useCartStore.getState().getSubtotal()).toBe(8997);

    useCartStore.getState().removeItem("prod-2", "L", "Neon Cyber");
    expect(useCartStore.getState().items.length).toBe(0);
  });

  it("formats Indian Rupee prices cleanly with formatPrice", () => {
    expect(formatPrice(1499)).toMatch(/₹\s?1,499/);
    expect(formatPrice(29999)).toMatch(/₹\s?29,999/);
  });
});
