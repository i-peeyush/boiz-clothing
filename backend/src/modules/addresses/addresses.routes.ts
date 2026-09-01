import { Router } from "express";
import { AddressesController } from "./addresses.controller";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.use(requireAuth);
router.get("/", AddressesController.getUserAddresses);
router.post("/", AddressesController.createAddress);
router.put("/:id", AddressesController.updateAddress);
router.delete("/:id", AddressesController.deleteAddress);

export default router;
