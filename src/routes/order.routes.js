import { Router } from "express";
import {
  getAllOrders,
  getOrderById,
  getOrdersByUser,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/order.controller.js";

const router = Router();

router.get("/", getAllOrders);
router.get("/user/:userId", getOrdersByUser);
router.get("/:id", getOrderById);
router.post("/", createOrder);
router.put("/:id/status", updateOrderStatus);
router.delete("/:id", deleteOrder);

export default router;
