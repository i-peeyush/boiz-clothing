"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, Truck, CheckCircle2, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ordersApi } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber) return;

    setLoading(true);
    setSearched(true);
    try {
      const res: any = await ordersApi.getByNumber(orderNumber);
      setOrder(res);
    } catch {
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="bg-gradient-to-b from-primary/10 via-background to-background py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Track Your Order
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Enter your order number to trace your streetwear drop in real-time.
          </p>

          <form onSubmit={handleTrack} className="mx-auto mt-8 flex max-w-md gap-2">
            <Input
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. BOIZ-123456"
              required
              className="h-12 rounded-full pl-6 shadow-sm"
            />
            <Button type="submit" size="lg" disabled={loading} className="rounded-full px-8 font-bold uppercase">
              {loading ? "Searching..." : "Track"}
            </Button>
          </form>
        </div>
      </section>

      {searched && (
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {order ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-border bg-card p-8 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order ID</span>
                  <h2 className="font-display text-2xl font-black">{order.orderNumber}</h2>
                </div>
                <div className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  Status: {order.status}
                </div>
              </div>

              {/* Progress Steps */}
              <div className="my-8 grid grid-cols-4 gap-2 text-center">
                <div className="space-y-2">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold">Confirmed</p>
                </div>
                <div className="space-y-2">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <Package className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold">Packed</p>
                </div>
                <div className="space-y-2">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Truck className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold">In Transit</p>
                </div>
                <div className="space-y-2">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Clock className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold">Delivered</p>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-4 border-t border-border pt-6">
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Package Content</h3>
                {order.items?.map((item: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity} | Size: {item.size ?? "M"}</p>
                    </div>
                    <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="rounded-3xl border border-border bg-card p-12 text-center">
              <Package className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
              <h3 className="mt-4 font-bold text-xl">Order Not Found</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Please double-check your order number and try again.
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
