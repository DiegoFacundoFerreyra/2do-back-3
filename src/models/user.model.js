//Aquí le decimos a MongoDB cómo debe ser un "Usuario" o un "Producto".
import mongoose from "mongoose";
import { USER_ROLES } from "../constants/index.js"; //Usamos las constantes, no strings sueltas para evitar errores de tipeo.

// Definimos el "molde" (Schema) de un usuario.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }, //Unico, no puede haber dos usuarios con el mismo email.
    password: { type: String, required: true },
    role: {
      type: String,
      // Solo permitimos los valores que definimos en USER_ROLES.
      enum: Object.values(USER_ROLES),
      default: USER_ROLES.USER, // Si no dicen nada, es USER.
    },
    address: { type: String },
    phone: { type: String },
    documents: [documentSchema], //Array de documentos
  },
  { timestamps: true }, // Esto agrega automáticamente createdAt y updatedAt.
);

// Creamos el "Modelo" final y lo exportamos.
export default mongoose.model("User", userSchema);
