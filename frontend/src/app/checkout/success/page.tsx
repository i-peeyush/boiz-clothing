"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ShoppingBag, Truck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ordersApi } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderNumber) {
      ordersApi.getByNumber(orderNumber).then((res: any) => setOrder(res)).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [orderNumber]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto" />
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">Order Not Found</h1>
        <p className="mt-4 text-muted-foreground">We couldn't find an order with that number.</p>
        <Link href="/shop">
          <Button className="mt-6">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for your order, {order.shippingAddressSnapshot?.fullName?.split(" ")[0] ?? "BOIZ"}!
        </p>
        <p className="mt-1 text-lg font-bold">Order #{order.orderNumber}</p>
      </div>

      <div className="rounded-2xl border bg-card p-6 mb-8">
        <h2 className="font-bold mb-4">Order Details</h2>
        <div className="space-y-4">
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4">
              <img
                src={item.image ?? "/placeholder-product.jpg"}
                alt={item.name}
                className="h-16 w-12 object-cover rounded"
              />
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.size && `${item.size} • `}
                  {item.color && `${item.color} • `}
                  Qty: {item.quantity}
                </p>
                <p className="font-bold text-primary">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatPrice(Number(order.subtotal))}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount</span>
                <span>-{formatPrice(Number(order.discount))}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span>Shipping</span>
              <span>{order.shippingCost === 0 ? "Free" : formatPrice(Number(order.shippingCost))}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total</span>
              <span>{formatPrice(Number(order.total))}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <div className="rounded-2xl border bg-card p-6 text-center">
          <CheckCircle className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-3 font-bold">Order Confirmed</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            We've received your order and will process it soon.
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-6 text-center">
          <Truck className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-3 font-bold">Ships Soon</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Expected to ship within 1-2 business days.
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-6 text-center">
          <Clock className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-3 font-bold">Track Delivery</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            We'll email you tracking info once it ships.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href={`/account/orders/${order.id}`}>
          <Button size="lg">
            View Order Details
          </Button>
        </Link>
        <Link href="/shop">
          <Button variant="outline" size="lg">
            <ShoppingBag className="h-5 w-5 mr-2" />
            Continue Shopping
          </Button>
        </Link>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        A confirmation email has been sent to {order.user?.email ?? order.guestEmail}.
      </p>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading order confirmation...</div>}>
      <CheckoutSuccessContent />
    </Suspense>
  );
}