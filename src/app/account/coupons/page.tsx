export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { redirect } from "next/navigation";
import { getCurrentDbUser } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, CheckCircle } from "lucide-react";

export const metadata = {
  title: "My Coupons",
  description: "View available coupons and discounts from BOIZ Clothing.",
};

export default async function CouponsPage() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/sign-in?redirect_url=/account/coupons");

  const coupons = await prisma.coupon.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black uppercase">My Coupons</h1>
      <p className="mt-2 text-muted-foreground">
        Use these codes at checkout to unlock discounts on your favorite streetwear.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {coupons.map((coupon) => (
          <Card
            key={coupon.id}
            className="relative overflow-hidden rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 transition-all hover:border-primary/45"
          >
            <div className="absolute right-0 top-0 h-16 w-16 -translate-y-4 translate-x-4 rotate-45 bg-accent/20" />
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Gift className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="font-mono text-2xl font-black tracking-wider text-primary">
                  {coupon.code}
                </CardTitle>
                <p className="text-xs text-muted-foreground">Active coupon code</p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-lg font-bold">
                  {coupon.type === "PERCENTAGE"
                    ? `${coupon.value}% OFF`
                    : `${formatPrice(Number(coupon.value))} OFF`}
                </p>
                {coupon.minOrderValue && (
                  <p className="text-xs text-muted-foreground">
                    Min order value: {formatPrice(Number(coupon.minOrderValue))}
                  </p>
                )}
                {coupon.expiresAt && (
                  <p className="text-xs text-muted-foreground">
                    Expires: {new Date(coupon.expiresAt).toLocaleDateString()}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600">
                <CheckCircle className="h-4 w-4" /> Available for your next purchase
              </div>
            </CardContent>
          </Card>
        ))}

        {coupons.length === 0 && (
          <div className="col-span-2 py-16 text-center text-muted-foreground border-2 border-dashed rounded-3xl">
            <Gift className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4">No active coupons available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
