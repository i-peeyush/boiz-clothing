export const dynamic = "force-dynamic";

import Link from "next/link";
import { getOrderByNumber } from "@/lib/actions/orders";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order: orderNumber } = await searchParams;
  const order = orderNumber ? await getOrderByNumber(orderNumber) : null;

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
      <h1 className="mt-6 font-display text-3xl font-black uppercase">
        Order Confirmed!
      </h1>
      <p className="mt-2 text-muted-foreground">
        Thank you for shopping with BOIZ. Your tribe just got stronger.
      </p>

      {order && (
        <div className="mt-8 rounded-3xl border p-6 text-left">
          <p className="text-sm text-muted-foreground">Order Number</p>
          <p className="font-bold">{order.orderNumber}</p>
          <p className="mt-4 text-sm text-muted-foreground">Total</p>
          <p className="text-xl font-bold text-primary">
            {formatPrice(Number(order.total))}
          </p>
          {order.estimatedDelivery && (
            <p className="mt-4 text-sm">
              Estimated delivery:{" "}
              {new Date(order.estimatedDelivery).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/shop">
          <Button variant="outline">Continue Shopping</Button>
        </Link>
        {order && (
          <Link href={`/track-order?order=${order.orderNumber}`}>
            <Button>Track Order</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
