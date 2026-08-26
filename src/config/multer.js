//Configuración centralizada de Multer. Define dónde se guardan los archivos, cómo se nombran, qué tipos se aceptan y el tamaño máximo.
///Analogía: Es como el "reglamento del depósito". Dice: "Solo aceptamos cajas de hasta 5MB, las nombramos con fecha y hora, y las guardamos en el estante correspondiente".
//Basicamente este archivo hace que se distribuyan los datos en los 3 archivos de la carpeta uploads segun corresponda cada uno.

import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import AppError from "../errors/AppError.js";

// 1. OBTENER LA RUTA DE LA CARPETA UPLOADS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, "../../uploads");

// 2. CONFIGURAR EL STORAGE (dónde y cómo se guardan los archivos)
const storage = multer.diskStorage({
  // Destino: carpeta según el tipo de documento
  destination: (req, file, cb) => {
    let folder = "users"; // por defecto

    if (file.fieldname === "receipt") {
      // Si es un comprobante, va a la carpeta correspondiente
      folder = req.params.entityType === "deliveries" ? "deliveries" : "orders";
    }

    const uploadPath = path.join(uploadsDir, folder);
    cb(null, uploadPath);
  },

  // Nombre del archivo: timestamp + nombre original (para evitar duplicados)
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

// 3. FILTRO DE ARCHIVOS (validar tipos permitidos)
const fileFilter = (req, file, cb) => {
  // Tipos MIME permitidos
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // Aceptar archivo
  } else {
    // Rechazar archivo con error
    cb(
      new AppError(
        `Tipo de archivo no permitido: ${file.mimetype}. Solo se aceptan: JPG, PNG, PDF, DOC, DOCX`,
        400,
        "INVALID_FILE_TYPE",
      ),
      false,
    );
  }
};

// 4. CREAR LA INSTANCIA DE MULTER
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB máximo
  },
});

// 5. MIDDLEWARE PARA MANEJAR ERRORES DE MULTER
export const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return next(
        new AppError(
          "El archivo supera el tamaño máximo permitido (5MB)",
          400,
          "FILE_TOO_LARGE",
        ),
      );
    }
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return next(
        new AppError(
          "Campo de archivo inesperado",
          400,
          "UNEXPECTED_FILE_FIELD",
        ),
      );
    }
  }
  next(err);
};

// 6. EXPORTAR configuraciones específicas para cada tipo de carga
export const uploadSingle = (fieldName) => upload.single(fieldName);
export const uploadDocument = upload.single("document");
export const uploadReceipt = upload.single("receipt");

export default upload;
