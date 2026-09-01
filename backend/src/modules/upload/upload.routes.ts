import { Router } from "express";
import { UploadController } from "./upload.controller";

const router = Router();

router.post("/", UploadController.upload);

export default router;
