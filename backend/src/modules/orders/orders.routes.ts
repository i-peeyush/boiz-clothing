import { Router } from "express";
import { OrdersController } from "./orders.controller";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.post("/", OrdersController.createOrder);
router.get("/my-orders", requireAuth, OrdersController.getUserOrders);
router.get("/track/:orderNumber", OrdersController.getOrderByNumber);
router.post("/return", OrdersController.requestReturn);

export default router;
