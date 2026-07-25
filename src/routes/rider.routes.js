import { Router } from "express";
import {
  getAllRiders,
  getAvailableRiders,
  getRiderById,
  createRider,
  updateRider,
  deleteRider,
} from "../controllers/rider.controller.js";

const router = Router();

router.get("/", getAllRiders);
router.get("/available", getAvailableRiders);
router.get("/:id", getRiderById);
router.post("/", createRider);
router.put("/:id", updateRider);
router.delete("/:id", deleteRider);

export default router;
