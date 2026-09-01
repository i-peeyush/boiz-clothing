import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { config } from "./config";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

import productsRouter from "./modules/products/products.routes";
import categoriesRouter from "./modules/categories/categories.routes";
import collectionsRouter from "./modules/collections/collections.routes";
import ordersRouter from "./modules/orders/orders.routes";
import cartRouter from "./modules/cart/cart.routes";
import wishlistRouter from "./modules/wishlist/wishlist.routes";
import reviewsRouter from "./modules/reviews/reviews.routes";
import couponsRouter from "./modules/coupons/coupons.routes";
import addressesRouter from "./modules/addresses/addresses.routes";
import adminRouter from "./modules/admin/admin.routes";
import uploadRouter from "./modules/upload/upload.routes";
import paymentsRouter from "./modules/payments/payments.routes";
import aiRouter from "./modules/ai/ai.routes";
import settingsRouter from "./modules/settings/settings.routes";
import usersRouter from "./modules/users/users.routes";
import newsletterRouter from "./modules/newsletter/newsletter.routes";
import webhooksRouter from "./routes/webhooks";

const app = express();

app.use(helmet());
app.use(cors(config.cors));

// Webhooks require raw body before express.json body parser
app.use("/api/webhooks", webhooksRouter);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: "Too many requests, please try again later" },
});
app.use("/api/", limiter);

app.get("/health", (req, res) => {
  res.json({ status: "ok", brand: "BOIZ Clothing", timestamp: new Date().toISOString() });
});

app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/collections", collectionsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/cart", cartRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/coupons", couponsRouter);
app.use("/api/addresses", addressesRouter);
app.use("/api/admin", adminRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/ai", aiRouter);
app.use("/api/settings", settingsRouter);
app.use("/api/users", usersRouter);
app.use("/api/newsletter", newsletterRouter);

app.use(notFoundHandler);
app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(config.port, () => {
    console.log(`🚀 BOIZ Backend server running on port ${config.port}`);
    console.log(`📝 Environment: ${config.nodeEnv}`);
  });
}

export default app;