// ROL: Rutas para endpoints de carga de documentos.

import { Router } from "express";
import {
  uploadDocument,
  uploadReceipt,
  handleMulterError,
} from "../config/multer.js";
import {
  uploadUserDocument,
  uploadDeliveryReceipt,
  getUserDocuments,
} from "../controllers/document.controller.js";

const router = Router();

// Subir documento de usuario: POST /api/documents/users/:id
router.post(
  "/users/:id",
  uploadDocument,
  handleMulterError,
  uploadUserDocument,
);

// Obtener documentos de usuario: GET /api/documents/users/:id
router.get("/users/:id", getUserDocuments);

// Subir comprobante de entrega: POST /api/documents/deliveries/:id
router.post(
  "/deliveries/:id",
  uploadReceipt,
  handleMulterError,
  uploadDeliveryReceipt,
);

export default router;
