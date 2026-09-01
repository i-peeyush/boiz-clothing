import { Router } from "express";
import {
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../controllers/notifications";
import { validateParams } from "../middleware/validation";
import { z } from "zod";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", authMiddleware, getUserNotifications);
router.patch("/:id/read", authMiddleware, validateParams(z.object({ id: z.string() })), markNotificationAsRead);
router.post("/read-all", authMiddleware, markAllNotificationsAsRead);

export default router;