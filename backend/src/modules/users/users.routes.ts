import { Router } from "express";
import { UsersController } from "./users.controller";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.use(requireAuth);
router.get("/profile", UsersController.getProfile);
router.put("/profile", UsersController.updateProfile);
router.get("/recently-viewed", UsersController.getRecentlyViewed);
router.post("/recently-viewed", UsersController.addRecentlyViewed);

export default router;
