"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function getUserNotifications() {
  const user = await requireAuth();
  return prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
}

export async function markNotificationAsRead(id: string) {
  const user = await requireAuth();
  const notification = await prisma.notification.update({
    where: { id, userId: user.id },
    data: { isRead: true },
  });

  revalidatePath("/account/notifications");
  return notification;
}

export async function markAllNotificationsAsRead() {
  const user = await requireAuth();
  await prisma.notification.updateMany({
    where: { userId: user.id, isRead: false },
    data: { isRead: true },
  });

  revalidatePath("/account/notifications");
}
