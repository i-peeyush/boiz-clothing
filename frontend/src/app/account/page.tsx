"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { useUser, useClerk } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
  Package,
  Heart,
  MapPin,
  Bell,
  TicketPercent,
  Settings,
  User,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { ordersApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import type { Order } from "@/types";

const accountSections = [
  { href: "/account/orders", icon: Package, label: "Orders", description: "View your order history" },
  { href: "/account/addresses", icon: MapPin, label: "Addresses", description: "Manage shipping addresses" },
  { href: "/account/wishlist", icon: Heart, label: "Wishlist", description: "Your saved items" },
  { href: "/account/notifications", icon: Bell, label: "Notifications", description: "Order updates & alerts" },
  { href: "/account/coupons", icon: TicketPercent, label: "Coupons", description: "Your discount codes" },
];

export default function AccountPage() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  const { data: orders } = useQuery({
    queryKey: ["user-orders"],
    queryFn: () => ordersApi.getAll(),
    enabled: isLoaded,
  });

  const recentOrders = ((orders as any[]) || []).slice(0, 3);

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-8">
          <div className="h-12 bg-gray-200 rounded w-1/4" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-40 bg-gray-200 rounded-xl" />
            <div className="h-40 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">Please Sign In</h1>
        <p className="mt-4 text-muted-foreground">Sign in to access your account.</p>
        <Link href="/sign-in">
          <Button className="mt-6">Sign In</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">
          My Account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back, {user.firstName ?? user.username ?? "BOIZ"}!
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 space-y-6"
        >
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="font-bold text-lg">{user.firstName ?? user.username ?? "BOIZ Member"}</h2>
                <p className="text-sm text-muted-foreground">{user.primaryEmailAddress?.emailAddress}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t space-y-2">
              <Link href="/account/orders" className="flex items-center gap-3 text-sm hover:text-primary">
                <Package className="h-4 w-4" />
                Orders ({(orders as any[])?.length ?? 0})
              </Link>
              <Link href="/account/wishlist" className="flex items-center gap-3 text-sm hover:text-primary">
                <Heart className="h-4 w-4" />
                Wishlist
              </Link>
              <Link href="/account/addresses" className="flex items-center gap-3 text-sm hover:text-primary">
                <MapPin className="h-4 w-4" />
                Addresses
              </Link>
              <button
                onClick={() => signOut()}
                className="flex w-full items-center gap-3 text-sm text-destructive hover:underline"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-bold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/shop">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Package className="h-4 w-4" />
                  Browse Products
                </Button>
              </Link>
              <Link href="/collections/new-drops">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Heart className="h-4 w-4" />
                  New Drops
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg">Recent Orders</h2>
              <Link href="/account/orders" className="text-sm text-primary hover:underline">
                View All
              </Link>
            </div>
            {recentOrders.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>No orders yet</p>
                <Link href="/shop" className="mt-2 inline-block text-primary hover:underline">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <Link
                    key={order.id}
                    href={`/account/orders/${order.id}`}
                    className="flex items-center gap-4 p-4 rounded-xl border hover:bg-muted/50 transition-colors"
                  >
                    <div className="h-16 w-12 shrink-0 overflow-hidden rounded bg-muted">
                      <Image
                        src={order.items[0]?.image ?? "/placeholder-product.jpg"}
                        alt={order.items[0]?.name ?? "Order"}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        Order #{order.orderNumber}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length} item{order.items.length > 1 ? "s" : ""} • {formatPrice(Number(order.total))}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === "DELIVERED"
                            ? "bg-green-100 text-green-800"
                            : order.status === "CANCELLED"
                            ? "bg-red-100 text-red-800"
                            : order.status === "SHIPPED"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {accountSections.map((section, i) => (
              <motion.div
                key={section.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={section.href}
                  className="block rounded-2xl border bg-card p-6 hover:border-primary/50 hover:bg-primary/5 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <section.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold">{section.label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{section.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}