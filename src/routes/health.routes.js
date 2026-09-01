// ROL: Ruta para el endpoint de health check.

import { Router } from "express";
import { getHealth } from "../controllers/health.controller.js";

const router = Router();

// GET /api/health - Health check de la API
router.get("/", getHealth);

export default router;
