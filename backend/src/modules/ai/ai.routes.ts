import { Router } from "express";
import { AIController } from "./ai.controller";

const router = Router();

router.get("/outfit/:productId", AIController.getOutfit);
router.post("/size-recommendation", AIController.recommendSize);

export default router;
