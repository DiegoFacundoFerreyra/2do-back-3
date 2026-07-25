import express from "express";
import connectDB from "./config/db.js";
import config from "./config/env.config.js";

import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";
import riderRoutes from "./routes/rider.routes.js";
import deliveryRoutes from "./routes/delivery.routes.js";
import mockRoutes from "./routes/mock.routes.js";

const app = express();

app.use(express.json());

// Rutas
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/riders", riderRoutes);
app.use("/api/deliveries", deliveryRoutes);
app.use("/api/mocks", mockRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "ShipNow API running", env: config.NODE_ENV });
});

const start = async () => {
  try {
    await connectDB();
    app.listen(config.PORT, () => {
      console.log(`🚀 Server running on http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

start();
