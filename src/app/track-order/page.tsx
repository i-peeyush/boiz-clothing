"use client";

import { useState } from "react";
import { getOrderByNumber } from "@/lib/actions/orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";
import { Package, Truck, CheckCircle } from "lucide-react";

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [order, setOrder] = useState<Awaited<ReturnType<typeof getOrderByNumber>>>(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await getOrderByNumber(orderNumber.trim().toUpperCase());
    setOrder(result);
    setLoading(false);
  };

  const steps = [
    { key: "PENDING", label: "Order Placed", icon: Package },
    { key: "CONFIRMED", label: "Confirmed", icon: CheckCircle },
    { key: "SHIPPED", label: "Shipped", icon: Truck },
    { key: "DELIVERED", label: "Delivered", icon: CheckCircle },
  ];

  const statusOrder = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];
  const currentIndex = order ? statusOrder.indexOf(order.status) : -1;

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-display text-4xl font-black uppercase text-center">
        Track Order
      </h1>
      <p className="mt-2 text-center text-muted-foreground">
        Enter your order number to track delivery
      </p>

      <form onSubmit={handleTrack} className="mt-8 space-y-4">
        <div>
          <Label htmlFor="orderNumber">Order Number</Label>
          <Input
            id="orderNumber"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="BOIZ-XXXXX-XXXX"
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Tracking..." : "Track Order"}
        </Button>
      </form>

      {order && (
        <div className="mt-8 rounded-3xl border p-6">
          <div className="flex justify-between">
            <div>
              <p className="font-bold">{order.orderNumber}</p>
              <p className="text-sm capitalize text-muted-foreground">
                {order.status.toLowerCase()}
              </p>
            </div>
            <p className="font-bold text-primary">
              {formatPrice(Number(order.total))}
            </p>
          </div>

          {order.trackingNumber && (
            <p className="mt-4 text-sm">
              Tracking: <strong>{order.trackingNumber}</strong>
            </p>
          )}

          <div className="mt-6 space-y-4">
            {steps.map((step, i) => {
              const isComplete = currentIndex >= statusOrder.indexOf(step.key);
              return (
                <div key={step.key} className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      isComplete ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <step.icon className="h-4 w-4" />
                  </div>
                  <span className={isComplete ? "font-medium" : "text-muted-foreground"}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {order === null && orderNumber && !loading && (
        <p className="mt-4 text-center text-destructive">Order not found</p>
      )}
    </div>
  );
}
