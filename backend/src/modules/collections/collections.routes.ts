import { Router } from "express";
import { CollectionsController } from "./collections.controller";

const router = Router();

router.get("/", CollectionsController.getCollections);
router.get("/:slug", CollectionsController.getCollectionBySlug);

export default router;
