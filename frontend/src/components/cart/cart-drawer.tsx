"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  Star,
  Share2,
  Heart,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useCreateOrder } from "@/hooks/useApi";
import { productsApi } from "@/lib/api";

export function CartDrawer() {
  const { items, isOpen, closeCart, getSubtotal, removeItem, updateQuantity, getTotalItems } = useCartStore();
  const router = useRouter();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const createOrderMutation = useCreateOrder();

  const subtotal = getSubtotal();
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    if (items.length === 0) return;
    
    setCheckoutLoading(true);
    try {
      const response: any = await createOrderMutation.mutateAsync({
        items: items.map((item: any) => ({
          productId: item.productId,
          name: item.name || item.product?.name,
          slug: item.slug || item.product?.slug,
          price: item.price || item.product?.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
          image: item.image || item.product?.images?.[0]?.url || "",
        })),
        checkoutData: {
          email: "",
          fullName: "",
          phone: "",
          line1: "",
          city: "",
          state: "",
          postalCode: "",
          country: "IN",
          paymentProvider: "STRIPE",
        },
      });

      if (response?.checkoutUrl) {
        window.location.href = response.checkoutUrl;
      } else if (response?.razorpay) {
        // Handle Razorpay payment
        const options = {
          key: response.razorpay.key,
          amount: response.razorpay.amount,
          currency: response.razorpay.currency,
          name: "BOIZ Clothing",
          description: `Order ${response.order.orderNumber}`,
          order_id: response.razorpay.orderId,
          handler: async (razorpayResponse: any) => {
            router.push(`/checkout/success?order=${response.order.orderNumber}`);
          },
          prefill: {
            email: "",
            contact: "",
          },
          theme: { color: "#2563eb" },
        };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      }
    } catch (error) {
      toast.error("Checkout failed. Please try again.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50"
        onClick={closeCart}
        aria-hidden="true"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white flex flex-col shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-bold text-lg">Cart ({getTotalItems()})</h2>
          <button onClick={closeCart} className="p-1 rounded-lg hover:bg-muted" aria-label="Close cart">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">Your cart is empty</p>
              <Link href="/shop" onClick={closeCart}>
                <Button className="mt-4">Continue Shopping</Button>
              </Link>
            </div>
          ) : (
            items.map((itemRaw) => {
              const item = itemRaw as any;
              return (
                <motion.div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-3"
                >
                  <Link href={`/products/${item.slug || item.product?.slug}`} className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={item.image || item.product?.images?.[0]?.url || ""} alt={item.name || item.product?.name || "Product"} fill className="object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.slug || item.product?.slug}`}>
                      <h3 className="font-medium line-clamp-1">{item.name || item.product?.name}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {item.size && `${item.size} • `}
                      {item.color}
                    </p>
                    <p className="mt-1 font-bold text-primary">{formatPrice(item.price || item.product?.price || 0)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1), item.size, item.color)}
                      className="h-8 w-8 rounded-lg border flex items-center justify-center"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1, item.size, item.color)}
                      className="h-8 w-8 rounded-lg border flex items-center justify-center"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.productId, item.size, item.color)}
                  className="p-1 rounded-lg hover:bg-muted text-muted-foreground"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
                </motion.div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-4 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              {subtotal < 999 && (
                <p className="text-xs text-muted-foreground">
                  Add {formatPrice(999 - subtotal)} more for free shipping!
                </p>
              )}
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={handleCheckout}
              disabled={checkoutLoading}
            >
              {checkoutLoading ? "Processing..." : `Checkout - ${formatPrice(total)}`}
            </Button>
            <Link href="/shop" onClick={closeCart}>
              <Button variant="outline" className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        )}
      </motion.aside>
    </div>
  );
}