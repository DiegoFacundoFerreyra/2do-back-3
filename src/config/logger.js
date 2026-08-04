// ROL: El "Diario de Bitácora" del servidor. Registra TODO lo importante.
//¿Qué es? Es la configuración central del logger. Define CÓMO se guardan los logs, en qué formato, y dónde.
//Analogía: Es como configurar una cámara de seguridad. Le decimos: "Grabá todo lo que pase, pero guardá en archivos separados los errores graves, y borrá los videos de hace más de 14 días".

// 1. IMPORTS: Traemos Winston y el archivador automático.
import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import path from "path";
import { fileURLToPath } from "url";

// 2. OBTENER LA RUTA DE LA CARPETA DEL PROYECTO (para saber dónde guardar los logs)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logsDir = path.join(__dirname, "../../logs");

// 3. DEFINIR LOS NIVELES DE LOG (de menor a mayor importancia)
// debug < http < info < warning < error < fatal
const levels = {
  fatal: 0, // Catástrofe total (ej: no se puede conectar a MongoDB)
  error: 1, // Algo falló (ej: error al crear un pedido)
  warning: 2, // Advertencia (ej: pedido sin repartidor asignado)
  info: 3, // Información normal (ej: servidor iniciado)
  http: 4, // Peticiones HTTP recibidas
  debug: 5, // Información detallada para debugging
};

// 4. DEFINIR LOS COLORES para cada nivel (solo para la consola, para que sea más fácil de leer)
const colors = {
  fatal: "red",
  error: "red",
  warning: "yellow",
  info: "green",
  http: "magenta",
  debug: "white",
};

// Activar los colores en Winston
winston.addColors(colors);

// 5. DEFINIR EL FORMATO de los mensajes
// Cada log tendrá: fecha + nivel + mensaje
const format = winston.format.combine(
  // Agregar timestamp con formato personalizado
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  // Agregar el color según el nivel
  winston.format.colorize({ all: true }),
  // Definir cómo se ve el mensaje final
  winston.format.printf(({ timestamp, level, message }) => {
    return `${timestamp} [${level}] ${message}`;
  }),
);

// 6. CONFIGURAR EL LOGGER según el entorno (desarrollo vs producción)
const isDevelopment = process.env.NODE_ENV === "development";

// Crear el logger
const logger = winston.createLogger({
  levels,
  // En desarrollo mostramos desde debug, en producción solo desde info
  level: isDevelopment ? "debug" : "info",
  format,
  transports: [
    // --- TRANSPORTE 1: Consola (siempre activo) ---
    // Muestra los logs en la terminal mientras el servidor corre
    new winston.transports.Console(),

    // --- TRANSPORTE 2: Archivo de errores (solo error y fatal) ---
    // Guarda SOLO los errores graves en un archivo que rota cada día
    new DailyRotateFile({
      dirname: logsDir,
      filename: "error-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true, // Comprime los archivos viejos
      maxSize: "20m", // Máximo 20MB por archivo
      maxFiles: "14d", // Conserva logs de los últimos 14 días
      level: "error", // Solo guarda errores y fatales
      format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.printf(({ timestamp, level, message }) => {
          return `${timestamp} [${level}] ${message}`;
        }),
      ),
    }),

    // --- TRANSPORTE 3: Archivo combinado (todos los niveles) ---
    // Guarda TODOS los logs (info, warning, error, etc.) en otro archivo
    new DailyRotateFile({
      dirname: logsDir,
      filename: "combined-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true,
      maxSize: "20m",
      maxFiles: "14d",
      level: "debug", // Guarda todo desde debug en adelante
      format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.printf(({ timestamp, level, message }) => {
          return `${timestamp} [${level}] ${message}`;
        }),
      ),
    }),
  ],
});

// 7. EXPORTAR el logger para usarlo en cualquier parte del proyecto
export default logger;
