import { Router } from "express";
import {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../controllers/addresses";
import { validate, validateParams } from "../middleware/validation";
import { addressSchema } from "../validations";
import { z } from "zod";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", authMiddleware, getAddresses);
router.post("/", authMiddleware, validate(addressSchema), createAddress);
router.put("/:id", authMiddleware, validateParams(z.object({ id: z.string() })), validate(addressSchema), updateAddress);
router.delete("/:id", authMiddleware, validateParams(z.object({ id: z.string() })), deleteAddress);
router.post("/:id/default", authMiddleware, validateParams(z.object({ id: z.string() })), setDefaultAddress);

export default router;