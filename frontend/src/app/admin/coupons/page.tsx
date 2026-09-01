export const dynamic = "force-dynamic";

import { adminApi } from "@/lib/api";
import { CouponsClient } from "./coupons-client";

export const metadata = {
  title: "Manage Coupons",
  description: "Manage discount codes for BOIZ Clothing.",
};

export default async function AdminCouponsPage() {
  let coupons: any[] = [];
  try {
    coupons = ((await adminApi.getCoupons()) as any[]) || [];
  } catch (err) {
    console.error("Failed to fetch coupons:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Coupons</h1>
      <p className="text-muted-foreground">Manage active discounts and customer promotions</p>
      <div className="mt-8">
        <CouponsClient initialCoupons={coupons} />
      </div>
    </div>
  );
}
