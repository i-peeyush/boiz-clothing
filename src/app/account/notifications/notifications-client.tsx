"use client";

import { useState } from "react";
import {
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "@/lib/actions/notifications";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bell, BellOff, Check, CheckCheck } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface NotificationsClientProps {
  initialNotifications: {
    id: string;
    title: string;
    message: string;
    type: string;
    isRead: boolean;
    link: string | null;
    createdAt: Date;
  }[];
}

export function NotificationsClient({
  initialNotifications,
}: NotificationsClientProps) {
  const [notifications, setNotifications] = useState(initialNotifications);

  const handleMarkAsRead = async (id: string) => {
    try {
      await markNotificationAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
      toast.success("Marked as read");
    } catch {
      toast.error("Failed to mark as read");
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      toast.success("All marked as read");
    } catch {
      toast.error("Failed to mark all as read");
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-6">
      {unreadCount > 0 && (
        <div className="flex justify-end">
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
            <CheckCheck className="mr-2 h-4 w-4" /> Mark all read
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            className={`rounded-3xl border transition-all ${
              notif.isRead
                ? "border-border opacity-70"
                : "border-primary bg-primary/5"
            }`}
          >
            <CardContent className="flex items-start gap-4 p-6">
              <div
                className={`rounded-full p-2 ${
                  notif.isRead ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"
                }`}
              >
                <Bell className="h-5 w-5" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-semibold ${notif.isRead ? "text-muted-foreground" : "text-foreground"}`}>
                    {notif.title}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {new Date(notif.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{notif.message}</p>
                {notif.link && (
                  <div className="pt-2">
                    <Link
                      href={notif.link}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      View Details →
                    </Link>
                  </div>
                )}
              </div>
              {!notif.isRead && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleMarkAsRead(notif.id)}
                  aria-label="Mark as read"
                >
                  <Check className="h-4 w-4" />
                </Button>
              )}
            </CardContent>
          </Card>
        ))}

        {notifications.length === 0 && (
          <div className="py-16 text-center text-muted-foreground border-2 border-dashed rounded-3xl">
            <BellOff className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4">You don&apos;t have any notifications yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
