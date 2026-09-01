import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar el archivo .env correspondiente al entorno
const envFile = process.env.NODE_ENV === "test" ? ".env.test" : ".env";
dotenv.config({ path: path.resolve(__dirname, "../../", envFile) });

const config = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI,
  NODE_ENV: process.env.NODE_ENV || "development",
  JWT_SECRET: process.env.JWT_SECRET || "default-secret-change-in-production",
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
};

// Validar variables críticas al inicio
if (!config.MONGODB_URI) {
  console.error(
    "Error: MONGODB_URI no está definida en las variables de entorno",
  );
  process.exit(1);
}

export default config;
