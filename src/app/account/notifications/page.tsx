export const dynamic = "force-dynamic";

import { getUserNotifications } from "@/lib/actions/notifications";
import { NotificationsClient } from "./notifications-client";
import { redirect } from "next/navigation";
import { getCurrentDbUser } from "@/lib/auth";

export const metadata = {
  title: "My Notifications",
  description: "View updates about your orders and rewards from BOIZ Clothing.",
};

export default async function NotificationsPage() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/sign-in?redirect_url=/account/notifications");

  const notifications = await getUserNotifications();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black uppercase">My Notifications</h1>
      <p className="mt-2 text-muted-foreground">
        Stay updated on your drops, orders, and rewards.
      </p>
      <div className="mt-8">
        <NotificationsClient initialNotifications={notifications} />
      </div>
    </div>
  );
}
