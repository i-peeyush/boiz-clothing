import { Router } from "express";
import { AdminController } from "./admin.controller";
import { requireAdmin } from "../../middleware/auth";

const router = Router();

router.use(requireAdmin);
router.get("/analytics", AdminController.getAnalytics);
router.post("/products", AdminController.createProduct);
router.put("/products/:id", AdminController.updateProduct);
router.delete("/products/:id", AdminController.deleteProduct);
router.get("/orders", AdminController.getAllOrders);
router.put("/orders/:orderId/status", AdminController.updateOrderStatus);
router.get("/inventory", AdminController.getInventory);
router.put("/inventory/:variantId", AdminController.updateInventory);
router.get("/returns", AdminController.getReturns);
router.put("/returns/:returnId", AdminController.updateReturnStatus);
router.get("/reviews", AdminController.getReviews);
router.delete("/reviews/:reviewId", AdminController.deleteReview);
router.get("/customers", AdminController.getCustomers);
router.get("/coupons", AdminController.getCoupons);
router.post("/coupons", AdminController.createCoupon);
router.delete("/coupons/:id", AdminController.deleteCoupon);

export default router;
