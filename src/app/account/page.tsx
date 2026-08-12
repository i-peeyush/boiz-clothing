export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentDbUser } from "@/lib/auth";
import { getOrders } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Package,
  Heart,
  MapPin,
  Bell,
  Gift,
  Star,
  Users,
} from "lucide-react";

export default async function AccountPage() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/sign-in?redirect_url=/account");

  const orders = await getOrders(user.id);

  const tiers = ["BRONZE", "SILVER", "GOLD", "DIAMOND"];
  const tierIndex = tiers.indexOf(user.loyaltyTier);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black uppercase">
        My Account
      </h1>
      <p className="mt-2 text-muted-foreground">
        Welcome back, {user.firstName ?? "Tribe Member"}
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-primary" />
              Loyalty Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{user.loyaltyPoints}</p>
            <p className="text-xs text-muted-foreground capitalize">
              {user.loyaltyTier.toLowerCase()} tier
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${((tierIndex + 1) / 4) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Gift className="h-4 w-4 text-accent" />
              Referral Code
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-lg font-bold">{user.referralCode.slice(0, 8).toUpperCase()}</p>
            <p className="text-xs text-muted-foreground">Share & earn rewards</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Package className="h-4 w-4" />
              Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{orders.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4" />
              Referrals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">0</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/wishlist", icon: Heart, label: "Wishlist" },
          { href: "/account/addresses", icon: MapPin, label: "Addresses" },
          { href: "/account/notifications", icon: Bell, label: "Notifications" },
          { href: "/account/coupons", icon: Gift, label: "Coupons" },
        ].map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-3xl border p-4 transition-all hover:border-primary hover:shadow-md"
          >
            <Icon className="h-5 w-5 text-primary" />
            <span className="font-medium">{label}</span>
          </Link>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold">Recent Orders</h2>
        <div className="mt-4 space-y-4">
          {orders.slice(0, 5).map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-3xl border p-4"
            >
              <div>
                <p className="font-medium">{order.orderNumber}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold">{formatPrice(Number(order.total))}</p>
                <p className="text-xs capitalize text-muted-foreground">
                  {order.status.toLowerCase()}
                </p>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <p className="text-muted-foreground">No orders yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
