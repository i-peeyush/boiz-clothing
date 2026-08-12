export const dynamic = "force-dynamic";

import { getAdminStats } from "@/lib/actions/admin";
import { AnalyticsClient } from "./analytics-client";

export const metadata = {
  title: "Analytics Dashboard",
  description: "View store performance metrics, revenue growth, and conversion highlights.",
};

export default async function AdminAnalyticsPage() {
  const stats = await getAdminStats();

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
