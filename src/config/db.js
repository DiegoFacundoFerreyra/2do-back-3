import mongoose from "mongoose"; // Traemos Mongoose (la herramienta para hablar con MongoDB).
import config from "./env.config.js"; // Traemos la configuración para saber la URI de la base de datos.
import logger from "./logger.js"; // Traemos el logger para registrar errores de conexión a la base de datos.

// Creamos una función asíncrona porque conectar a internet tarda un poco.
const connectDB = async () => {
  try {
    // Intentamos conectarnos a MongoDB usando la URI de la config.
    const conn = await mongoose.connect(config.MONGODB_URI);
    // Si conecta, avisamos con un mensaje verde.
    logger.info(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    // Si falla, mostramos el error en rojo.
    logger.fatal(`MongoDB connection error: ${error.message}`);
    // Y cerramos el servidor porque sin base de datos no podemos trabajar.
    process.exit(1);
  }
};

// Exportamos la función para usarla en app.js.
export default connectDB;
