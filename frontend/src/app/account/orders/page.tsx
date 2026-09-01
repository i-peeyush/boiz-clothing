"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Package, Truck, CheckCircle, XCircle, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ordersApi } from "@/lib/api";
import { useOrders } from "@/hooks/useApi";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";

const statusConfig = {
  PENDING: { icon: Clock, color: "bg-yellow-100 text-yellow-800", label: "Pending" },
  CONFIRMED: { icon: Package, color: "bg-blue-100 text-blue-800", label: "Confirmed" },
  PROCESSING: { icon: Package, color: "bg-purple-100 text-purple-800", label: "Processing" },
  SHIPPED: { icon: Truck, color: "bg-indigo-100 text-indigo-800", label: "Shipped" },
  DELIVERED: { icon: CheckCircle, color: "bg-green-100 text-green-800", label: "Delivered" },
  CANCELLED: { icon: XCircle, color: "bg-red-100 text-red-800", label: "Cancelled" },
  RETURNED: { icon: XCircle, color: "bg-orange-100 text-orange-800", label: "Returned" },
  EXCHANGED: { icon: XCircle, color: "bg-cyan-100 text-cyan-800", label: "Exchanged" },
};

export default function OrdersPage() {
  const { data: ordersData, isLoading, refetch } = useOrders();
  const orders = (ordersData as any[]) || [];
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const handleToggleExpand = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">
          My Orders
        </h1>
        <p className="mt-2 text-muted-foreground">
          View and manage your order history
        </p>
      </motion.div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div key={i} className="animate-pulse rounded-2xl border bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="h-6 bg-gray-200 rounded w-24" />
              </div>
            </motion.div>
          ))}
        </div>
      ) : orders && orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border bg-card p-12 text-center"
        >
          <Package className="mx-auto h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-4 font-bold text-lg">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">Your order history will appear here</p>
          <Link href="/shop">
            <Button className="mt-4">
              Start Shopping
            </Button>
          </Link>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {orders?.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border bg-card overflow-hidden"
            >
              <button
                onClick={() => handleToggleExpand(order.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-12 shrink-0 overflow-hidden rounded bg-muted">
                    <Image
                      src={order.items[0]?.image ?? "/placeholder-product.jpg"}
                      alt={order.items[0]?.name ?? "Order"}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium">Order #{order.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} item{order.items.length > 1 ? "s" : ""} • {formatPrice(Number(order.total))}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[order.status as keyof typeof statusConfig]?.color}`}>
                    {statusConfig[order.status as keyof typeof statusConfig]?.label ?? order.status}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  {expandedOrder === order.id ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </button>

              {expandedOrder === order.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="border-t p-4 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <h4 className="font-medium mb-2">Shipping Address</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {order.shippingAddressSnapshot?.fullName}
                        <br />
                        {order.shippingAddressSnapshot?.line1}
                        {order.shippingAddressSnapshot?.line2 && `, ${order.shippingAddressSnapshot.line2}`}
                        <br />
                        {order.shippingAddressSnapshot?.city}, {order.shippingAddressSnapshot?.state} {order.shippingAddressSnapshot?.postalCode}
                        <br />
                        {order.shippingAddressSnapshot?.country}
                        <br />
                        {order.shippingAddressSnapshot?.phone}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Order Summary</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>{formatPrice(Number(order.subtotal))}</span>
                        </div>
                        {order.discount > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>Discount</span>
                            <span>-{formatPrice(Number(order.discount))}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{order.shippingCost === 0 ? "Free" : formatPrice(Number(order.shippingCost))}</span>
                        </div>
                        <div className="flex justify-between font-bold border-t pt-1">
                          <span>Total</span>
                          <span>{formatPrice(Number(order.total))}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link href={`/account/orders/${order.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                    {order.trackingNumber && order.trackingUrl && (
                      <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm">
                          <Truck className="h-4 w-4 mr-2" />
                          Track Order
                        </Button>
                      </a>
                    )}
                    {["PENDING", "CONFIRMED"].includes(order.status) && (
                      <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">
                        Cancel Order
                      </Button>
                    )}
                    {order.status === "DELIVERED" && (
                      <Button variant="outline" size="sm">
                        <Package className="h-4 w-4 mr-2" />
                        Return/Exchange
                      </Button>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}