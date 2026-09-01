import { Router } from "express";
import { WishlistController } from "./wishlist.controller";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.use(requireAuth);
router.get("/", WishlistController.getWishlist);
router.post("/", WishlistController.addItem);
router.delete("/:productId", WishlistController.removeItem);

export default router;
