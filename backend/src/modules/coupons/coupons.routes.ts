import { Router } from "express";
import { CouponsController } from "./coupons.controller";

const router = Router();

router.get("/", CouponsController.getCoupons);
router.post("/validate", CouponsController.validate);

export default router;
