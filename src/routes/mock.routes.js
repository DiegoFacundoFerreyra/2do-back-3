import { Router } from "express";
import {
  getMockUsers,
  getMockProducts,
  getMockRiders,
  seedUsers,
  seedProducts,
  seedRiders,
  seedOrders,
  seedDeliveries,
  seedAll,
} from "../controllers/mock.controller.js";

const router = Router();

// Datos simulados sin guardar
router.get("/users", getMockUsers);
router.get("/products", getMockProducts);
router.get("/riders", getMockRiders);

// Carga de datos en MongoDB
router.post("/seed/users", seedUsers);
router.post("/seed/products", seedProducts);
router.post("/seed/riders", seedRiders);
router.post("/seed/orders", seedOrders);
router.post("/seed/deliveries", seedDeliveries);
router.post("/seed/all", seedAll);

export default router;
