// Traemos la herramienta principal para crear el servidor web.
import express from "express";
// Traemos la función que conecta con la base de datos (el plomero).
import connectDB from "./config/db.js";
//Traemos la configuración segura (puerto, URI de la base de datos, etc.).
import config from "./config/env.config.js";
// 4. Traemos a los "mozos" (las rutas). Cada uno se encarga de su sección.
import logger from "./config/logger.js";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";
import riderRoutes from "./routes/rider.routes.js";
import deliveryRoutes from "./routes/delivery.routes.js";
import mockRoutes from "./routes/mock.routes.js";
import loggerRoutes from "./routes/logger.routes.js";
import swaggerSpec from "./config/swagger.js";
import swaggerUi from "swagger-ui-express";
import documentRoutes from "./routes/document.routes.js";
//Traemos al "Gerente de Quejas" (el middleware de errores).
import { errorHandler } from "./middlewares/errorHandler.js";

// Creamos la aplicación de Express.
const app = express();
// Le enseñamos al servidor a entender datos que llegan en formato JSON.
// Sin esta línea, si un cliente manda un usuario nuevo, el servidor no entendería el mensaje.
app.use(express.json());
// Si el cliente pide algo en "/api/users", lo atendemos con userRoutes.
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/riders", riderRoutes);
app.use("/api/deliveries", deliveryRoutes);
app.use("/api/mocks", mockRoutes);
app.use("/api/logger", loggerRoutes);
app.use("/api/documents", documentRoutes);

// Una ruta simple. Si alguien entra a la raíz "http://localhost:3000/", le saludamos.
app.get("/", (req, res) => {
  res.json({
    message: "ShipNow API running",
    env: config.NODE_ENV,
    docs: "/api/docs",
  });
});

//Agregar el middleware de errores AL FINAL (después de todas las rutas)
app.use(errorHandler);

const start = async () => {
  try {
    // Primero, intentamos conectar la base de datos.
    await connectDB();

    // Si la base de datos conecta exitosamente, prendemos el servidor.
    app.listen(config.PORT, () => {
      logger.info(` Server running on http://localhost:${config.PORT}`);
      logger.info(
        `Documentación Swagger disponible en http://localhost:${config.PORT}/api/docs`,
      );
    });
  } catch (error) {
    // Si la base de datos FALLA al arrancar (ej: MongoDB apagado), entramos acá.
    logger.fatal("Failed to start server:", error.message);
    // Matamos el proceso. No tiene sentido tener el servidor corriendo sin base de datos.
    process.exit(1);
  }
};

// Exportar la app para usarla en tests y en server.js
export default app;
