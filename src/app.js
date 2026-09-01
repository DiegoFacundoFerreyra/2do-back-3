import express from "express";
import config from "./config/env.config.js";
import logger from "./config/logger.js";
import swaggerSpec from "./config/swagger.js";
import swaggerUi from "swagger-ui-express";

import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";
import riderRoutes from "./routes/rider.routes.js";
import deliveryRoutes from "./routes/delivery.routes.js";
import mockRoutes from "./routes/mock.routes.js";
import loggerRoutes from "./routes/logger.routes.js";
import documentRoutes from "./routes/document.routes.js";
import healthRoutes from "./routes/health.routes.js";

import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());

// Swagger UI (solo en desarrollo)
if (config.NODE_ENV === "development") {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Health check (siempre disponible)
app.use("/api/health", healthRoutes);

// Rutas
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/riders", riderRoutes);
app.use("/api/deliveries", deliveryRoutes);
app.use("/api/documents", documentRoutes);

// Endpoints internos (solo en desarrollo)
if (config.NODE_ENV === "development") {
  app.use("/api/mocks", mockRoutes);
  app.use("/api/logger", loggerRoutes);
}

app.get("/", (req, res) => {
  res.json({
    message: "ShipNow API running",
    env: config.NODE_ENV,
    docs:
      config.NODE_ENV === "development"
        ? "/api/docs"
        : "Not available in production",
  });
});

app.use(errorHandler);

export default app;
