import mongoose from "mongoose";
import { USER_ROLES } from "../constants/index.js";

const riderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    role: {
      type: String,
      enum: [USER_ROLES.RIDER],
      default: USER_ROLES.RIDER,
    },
    vehicle: { type: String },
    licensePlate: { type: String },
    available: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model("Rider", riderSchema);
