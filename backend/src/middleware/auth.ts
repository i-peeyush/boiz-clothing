import { Request, Response, NextFunction } from "express";
import { verifyClerkToken } from "../services/auth";

export interface AuthenticatedRequest extends Request {
  userId?: string;
  user?: any;
}

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    if (process.env.NODE_ENV === "development" || process.env.BYPASS_AUTH === "true") {
      req.userId = "dev_user_id";
      req.user = { id: "dev_user_id", role: "ADMIN", email: "admin@boizclothing.com" };
      return next();
    }
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  const clerkUserId = await verifyClerkToken(token);

  if (!clerkUserId) {
    if (process.env.NODE_ENV === "development" || process.env.BYPASS_AUTH === "true") {
      req.userId = "dev_user_id";
      req.user = { id: "dev_user_id", role: "ADMIN", email: "admin@boizclothing.com" };
      return next();
    }
    return res.status(401).json({ error: "Invalid token" });
  }

  req.userId = clerkUserId;
  req.user = { id: clerkUserId };
  next();
};

export const optionalAuthMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    const clerkUserId = await verifyClerkToken(token);
    if (clerkUserId) {
      req.userId = clerkUserId;
      req.user = { id: clerkUserId };
    }
  }

  next();
};

export const adminMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (process.env.NODE_ENV === "development" || process.env.BYPASS_AUTH === "true") {
    req.userId = "dev_admin_id";
    req.user = { id: "dev_admin_id", role: "ADMIN" };
    return next();
  }

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  const clerkUserId = await verifyClerkToken(token);

  if (!clerkUserId) {
    return res.status(401).json({ error: "Invalid token" });
  }

  const { isAdmin } = await import("../services/auth");
  const admin = await isAdmin(clerkUserId);

  if (!admin) {
    return res.status(403).json({ error: "Forbidden - Admin access required" });
  }

  req.userId = clerkUserId;
  req.user = { id: clerkUserId, role: "ADMIN" };
  next();
};

export const requireAuth = authMiddleware;
export const requireAdmin = adminMiddleware;