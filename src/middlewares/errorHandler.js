//Es el middleware global de errores. Es como un "filtro" que atrapa TODOS los errores que suben desde los controllers/services y los convierte en una respuesta JSON uniforme.
//Sirve para que todos los errores tengan el mismo formato, sin importar dónde ocurrieron.

import { getErrorMessage } from "../errors/dictionary.js";
import AppError from "../errors/AppError.js";

// Este middleware tiene 4 parámetros (error, req, res, next) - ES OBLIGATORIO tener los 4 para que Express lo reconozca como middleware de errores.
export const errorHandler = (error, req, res, next) => {
  // Si el error es de tipo AppError (nuestro error personalizado), lo manejamos de forma especial
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      error: {
        code: error.code, // Ej: "USER_NOT_FOUND"
        message: getErrorMessage(error.code), // Mensaje del diccionario
        details: error.message, // Mensaje detallado original
      },
    });
  }

  // Si el error es de Mongoose (ej: ID inválido), lo convertimos a 400
  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      error: {
        code: "INVALID_ID",
        message: "El ID proporcionado no es válido",
        details: error.message,
      },
    });
  }

  // Si el error es de validación de Mongoose (ej: campo requerido faltante)
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Error de validación en los datos",
        details: Object.values(error.errors).map((err) => err.message),
      },
    });
  }

  // Si es un error de MongoDB por duplicado (ej: email ya existe)
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      error: {
        code: "DUPLICATE_FIELD",
        message: "Ya existe un registro con ese valor",
        details: error.keyValue,
      },
    });
  }

  // Si llegamos acá, es un error desconocido (bug del sistema)
  console.error("❌ Unhandled error:", error);

  return res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: getErrorMessage("INTERNAL_SERVER_ERROR"),
      details:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Ocurrió un error inesperado",
    },
  });
};
