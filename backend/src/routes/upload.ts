import { Router } from "express";
import {
  getUploadSignatureController,
  uploadImageController,
} from "../controllers/upload";
import { adminMiddleware } from "../middleware/auth";

const router = Router();

router.get("/signature", adminMiddleware, getUploadSignatureController);
router.post("/", adminMiddleware, uploadImageController);

export default router;