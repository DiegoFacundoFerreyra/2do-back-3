//El cartel en la entrada que dice "Para usuarios, vaya con el Mozo X".
import { Router } from "express"; // Traemos el Router de express (es como un mini-servidor para organizar rutas).

// Traemos las funciones de la api (Controller).
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

const router = Router();

// Conectamos el método HTTP y la URL con la función de la api.
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
