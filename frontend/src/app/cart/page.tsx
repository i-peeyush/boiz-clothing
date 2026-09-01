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
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useCreateOrder } from "@/hooks/useApi";
import { productsApi } from "@/lib/api";
import { toast } from "sonner";

export default function CartPage() {
  const router = useRouter();
  const { items, getSubtotal, removeItem, updateQuantity, getTotalItems, clearCart } = useCartStore();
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
          slug: item.slug,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
          image: item.image,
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
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl font-black uppercase tracking-tight mb-8"
      >
        Shopping Cart
      </motion.h1>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center min-h-[60vh] text-center"
        >
          <ShoppingBag className="h-24 w-24 text-muted-foreground/50" />
          <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">Looks like you haven't added anything yet.</p>
          <Link href="/shop">
            <Button className="mt-6" size="lg">
              <ShoppingBag className="h-5 w-5 mr-2" />
              Start Shopping
            </Button>
          </Link>
        </motion.div>
      ) : (
        <>
          <div className="lg:grid lg:grid-cols-3 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="rounded-2xl border overflow-hidden">
                {items.map((itemRaw, index) => {
                  const item = itemRaw as any;
                  return (
                    <motion.div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4 p-4 border-b last:border-0"
                    >
                      <Link href={`/products/${item.slug || item.product?.slug}`} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl">
                        <Image src={item.image || item.product?.images?.[0]?.url || ""} alt={item.name || item.product?.name || "Product"} fill className="object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.slug || item.product?.slug}`}>
                          <h3 className="font-medium line-clamp-1">{item.name || item.product?.name}</h3>
                        </Link>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.size && `${item.size} • `}
                          {item.color}
                        </p>
                        <p className="mt-2 font-bold text-primary">{formatPrice(item.price || item.product?.price || 0)}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1), item.size, item.color)}
                          className="h-9 w-9 rounded-lg border flex items-center justify-center hover:bg-muted"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.size, item.color)}
                          className="h-9 w-9 rounded-lg border flex items-center justify-center hover:bg-muted"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <span className="ml-2 text-sm text-muted-foreground">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size, item.color)}
                      className="p-2 rounded-lg hover:bg-muted text-muted-foreground"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </motion.div>
                );
              })}
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 rounded-2xl border bg-card p-6 space-y-4">
                <h2 className="font-bold text-lg">Order Summary</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal ({getTotalItems()} items)</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                  </div>
                  {subtotal < 999 && (
                    <p className="text-xs text-muted-foreground text-center">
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
                <Link href="/shop">
                  <Button variant="outline" className="w-full">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Continue Shopping
                  </Button>
                </Link>
                <p className="text-xs text-center text-muted-foreground">
                  Secure checkout powered by Stripe & Razorpay
                </p>
              </div>
            </motion.aside>
          </div>
        </>
      )}
    </div>
  );
}