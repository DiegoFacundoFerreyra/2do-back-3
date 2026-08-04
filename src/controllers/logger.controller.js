//¿Qué es? Un controller especial SOLO para probar que el logger funciona. No es parte del negocio real.
//Analogía: Es como un "botón de prueba" en una alarma. Lo apretás para verificar que todas las luces y sirenas funcionan.
// ROL: Controller de prueba para verificar que el logger funciona correctamente.
// NO es parte del negocio real. Solo sirve para testing.

// 1. IMPORT: Traemos el logger que configuramos
import logger from "../config/logger.js";

// 2. FUNCIÓN: Genera un log de cada nivel para probar
export const testLogger = (req, res) => {
  // Generamos un log de cada nivel
  logger.debug("Este es un mensaje de DEBUG (solo visible en desarrollo)");
  logger.http("Este es un mensaje de HTTP (registro de peticiones)");
  logger.info("Este es un mensaje de INFO (información general)");
  logger.warning("Este es un mensaje de WARNING (advertencia)");
  logger.error("Este es un mensaje de ERROR (algo falló)");
  logger.fatal("Este es un mensaje de FATAL (catástrofe total)");

  // Respondemos al cliente confirmando que se generaron los logs
  res.status(200).json({
    success: true,
    message: "Logs de prueba generados. Revisá la consola y la carpeta /logs",
    levels: ["debug", "http", "info", "warning", "error", "fatal"],
  });
};
