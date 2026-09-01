export const dynamic = "force-dynamic";

import { adminApi } from "@/lib/api";
import { AnalyticsClient } from "./analytics-client";

export const metadata = {
  title: "Analytics Dashboard",
  description: "View store performance metrics, revenue growth, and conversion highlights.",
};

export default async function AdminAnalyticsPage() {
  let stats: any = { totalRevenue: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0, abandonedCarts: 0, recentOrders: [], topProducts: [] };
  try {
    stats = await adminApi.getStats();
  } catch (err) {
    console.error("Failed to fetch admin stats:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Analytics</h1>
      <p className="text-muted-foreground">Detailed overview of sales performance, daily checkouts, and customer activity</p>
      <div className="mt-8">
        <AnalyticsClient stats={stats} />
      </div>
    </div>
  );
}
