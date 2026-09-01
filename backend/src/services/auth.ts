import { createClerkClient } from "@clerk/clerk-sdk-node";
import { config } from "../config";
import { prisma } from "../config/prisma";
import { UserRole } from "@prisma/client";

export const clerkClient: ReturnType<typeof createClerkClient> = createClerkClient({
  secretKey: config.clerk.secretKey,
});

export interface AuthUser {
  id: string;
  clerkId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
  role: UserRole;
  loyaltyPoints: number;
  loyaltyTier: string;
}

export async function getCurrentDbUser(clerkUserId: string): Promise<AuthUser | null> {
  if (!clerkUserId) return null;

  const clerkUser = await clerkClient.users.getUser(clerkUserId);
  if (!clerkUser) return null;

  const dbUser = await prisma.user.upsert({
    where: { clerkId: clerkUserId },
    update: {
      email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
      firstName: clerkUser.firstName,
      lastName: clerkUser.lastName,
      imageUrl: clerkUser.imageUrl,
    },
    create: {
      clerkId: clerkUserId,
      email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
      firstName: clerkUser.firstName,
      lastName: clerkUser.lastName,
      imageUrl: clerkUser.imageUrl,
    },
  });

  return {
    id: dbUser.id,
    clerkId: dbUser.clerkId,
    email: dbUser.email,
    firstName: dbUser.firstName,
    lastName: dbUser.lastName,
    imageUrl: dbUser.imageUrl,
    role: dbUser.role,
    loyaltyPoints: dbUser.loyaltyPoints,
    loyaltyTier: dbUser.loyaltyTier,
  };
}

export async function requireAuth(clerkUserId: string | null): Promise<AuthUser> {
  if (!clerkUserId) throw new Error("Unauthorized");
  const user = await getCurrentDbUser(clerkUserId);
  if (!user) throw new Error("Unauthorized");
  return user;
}

export async function requireAdmin(clerkUserId: string | null): Promise<AuthUser> {
  const user = await requireAuth(clerkUserId);
  if (user.role !== "ADMIN") throw new Error("Forbidden");
  return user;
}

export async function isAdmin(clerkUserId: string | null): Promise<boolean> {
  try {
    const user = await getCurrentDbUser(clerkUserId || "");
    return user?.role === UserRole.ADMIN;
  } catch {
    return false;
  }
}

export async function verifyClerkToken(token: string): Promise<string | null> {
  try {
    const payload = await clerkClient.verifyToken(token);
    return payload.sub;
  } catch {
    return null;
  }
}