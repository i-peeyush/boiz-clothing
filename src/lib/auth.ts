import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@prisma/client";

export async function getCurrentDbUser() {
  const user = await currentUser();
  if (!user) return null;

  const dbUser = await prisma.user.upsert({
    where: { clerkId: user.id },
    update: {
      email: user.emailAddresses[0]?.emailAddress ?? "",
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl,
    },
    create: {
      clerkId: user.id,
      email: user.emailAddresses[0]?.emailAddress ?? "",
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl,
    },
  });

  return dbUser;
}

export async function requireAuth() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  const user = await getCurrentDbUser();
  if (!user) throw new Error("Unauthorized");
  return user;
}

export async function requireAdmin() {
  const dbUser = await requireAuth();
  if (dbUser.role !== "ADMIN") throw new Error("Forbidden");
  return dbUser;
}

export async function isAdmin() {
  try {
    const dbUser = await getCurrentDbUser();
    return dbUser?.role === UserRole.ADMIN;
  } catch {
    return false;
  }
}
