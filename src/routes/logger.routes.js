//¿Qué es? La ruta que conecta la URL con el controller de prueba.
// ROL: Define la ruta para el endpoint de prueba del logger.

import { Router } from "express";
import { testLogger } from "../controllers/logger.controller.js";

const router = Router();

// Cuando el cliente hace GET /api/logger/test, ejecuta testLogger
router.get("/test", testLogger);

export default router;
