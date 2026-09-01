import { Router } from "express";
import { ProductsController } from "./products.controller";

const router = Router();

router.get("/", ProductsController.getProducts);
router.get("/slug/:slug", ProductsController.getProductBySlug);
router.get("/:id", ProductsController.getProductById);

export default router;
