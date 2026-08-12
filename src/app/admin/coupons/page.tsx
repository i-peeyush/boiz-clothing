export const dynamic = "force-dynamic";

import { getAllCoupons } from "@/lib/actions/admin";
import { CouponsClient } from "./coupons-client";

export const metadata = {
  title: "Manage Coupons",
  description: "Manage discount codes for BOIZ Clothing.",
};

export default async function AdminCouponsPage() {
  const coupons = await getAllCoupons();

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
