import { auth, currentUser } from "@clerk/nextjs/server";

export async function getCurrentUser() {
  const user = await currentUser();
  return user;
}

export async function requireAuth() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  return userId;
}

export async function isAdmin() {
  try {
    const user = await currentUser();
    if (!user) return false;
    // Check Clerk metadata or admin email / role
    const role = (user.publicMetadata as { role?: string })?.role;
    if (role === "ADMIN") return true;

    // Fallback check if user email is admin
    const email = user.emailAddresses[0]?.emailAddress;
    if (email && process.env.ADMIN_EMAIL && email === process.env.ADMIN_EMAIL) {
      return true;
    }

    return role === "ADMIN";
  } catch {
    return false;
  }
}
