import { Router } from "express";
import {
  getAllDeliveries,
  getDeliveryById,
  getDeliveryByOrder,
  createDelivery,
  updateDeliveryStatus,
  deleteDelivery,
} from "../controllers/delivery.controller.js";

const router = Router();

router.get("/", getAllDeliveries);
router.get("/order/:orderId", getDeliveryByOrder);
router.get("/:id", getDeliveryById);
router.post("/", createDelivery);
router.put("/:id/status", updateDeliveryStatus);
router.delete("/:id", deleteDelivery);

export default router;
