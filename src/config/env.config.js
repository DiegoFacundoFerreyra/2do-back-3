import dotenv from "dotenv"; // Traemos la herramienta 'dotenv' para leer el archivo .env

// Le decimos a dotenv que lea el archivo .env y cargue las variables en el sistema.
dotenv.config();

// Lista de variables OBLIGATORIAS. Si falta una, el servidor no arranca.
const REQUIRED_ENV_VARS = ["PORT", "MONGODB_URI", "NODE_ENV"];

// Recorremos la lista una por una...
for (const varName of REQUIRED_ENV_VARS) {
  // Si la variable NO existe en el sistema...
  if (!process.env[varName]) {
    // ...Lanzamos un error y matamos el servidor.
    throw new Error(`Missing required environment variable: ${varName}`);
  }
}

// Si todo salió bien, creamos un objeto 'config' con los valores limpios.
const config = {
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
  NODE_ENV: process.env.NODE_ENV,
};

// Exportamos este objeto para que otros archivos (como app.js) puedan usarlo.
export default config;
