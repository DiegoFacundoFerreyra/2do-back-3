// Este archivo se encarga SOLO de levantar el servidor. La app queda en app.js.
// ROL: Levantar el servidor. La lógica de la app está en app.js.

import connectDB from "./config/db.js";
import config from "./config/env.config.js";
import logger from "./config/logger.js";
import app from "./app.js"; //Importamos la app (sin levantar servidor)

const start = async () => {
  try {
    await connectDB();
    app.listen(config.PORT, () => {
      logger.info(`Servidor ShipNow escuchando en el puerto ${config.PORT}`);
      logger.info(
        `Documentación Swagger disponible en http://localhost:${config.PORT}/api/docs`,
      );
    });
  } catch (error) {
    logger.fatal(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

start();
