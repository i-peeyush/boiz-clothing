"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, setCartOpen, updateQuantity, removeItem, getSubtotal } =
    useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b p-6">
              <h2 className="text-xl font-bold">Your Cart</h2>
              <Button variant="ghost" size="sm" onClick={() => setCartOpen(false)}>
                Close
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 font-medium">Your cart is empty</p>
                  <p className="text-sm text-muted-foreground">
                    Find your next fit in the shop
                  </p>
                  <Link href="/shop" onClick={() => setCartOpen(false)}>
                    <Button className="mt-4">Shop Now</Button>
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 rounded-2xl border p-3"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={100}
                        className="rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <Link
                          href={`/products/${item.slug}`}
                          className="font-medium hover:text-primary"
                          onClick={() => setCartOpen(false)}
                        >
                          {item.name}
                        </Link>
                        {(item.size || item.color) && (
                          <p className="text-xs text-muted-foreground">
                            {[item.size, item.color].filter(Boolean).join(" / ")}
                          </p>
                        )}
                        <p className="font-bold text-primary">
                          {formatPrice(item.price)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="ml-auto h-7 w-7 text-destructive"
                            onClick={() => removeItem(item.id)}
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t p-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>Subtotal</span>
                  <span className="text-primary">{formatPrice(getSubtotal())}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Shipping calculated at checkout
                </p>
                <Link href="/checkout" onClick={() => setCartOpen(false)}>
                  <Button size="lg" className="mt-4 w-full">
                    Checkout
                  </Button>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
