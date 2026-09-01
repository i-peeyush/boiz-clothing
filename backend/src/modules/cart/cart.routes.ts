import { Router } from "express";
import { CartController } from "./cart.controller";

const router = Router();

router.get("/", CartController.getCart);
router.post("/items", CartController.addItem);
router.put("/items/:id", CartController.updateQuantity);
router.delete("/items/:id", CartController.removeItem);
router.delete("/", CartController.clearCart);

export default router;
