//Aquí definimos TODOS los errores específicos de nuestro negocio (dominio).
//Lo necesitamos para no escribir throw new Error("User not found") en cada service. Ahora vamos a poder hacer throw new UserNotFoundError().
import AppError from "./AppError.js";

// ERRORES DE USUARIOS
export class UserNotFoundError extends AppError {
  constructor(id) {
    super(
      `User not found with id: ${id}`,
      404, // HTTP Not Found
      "USER_NOT_FOUND",
    );
  }
}

export class UserAlreadyExistsError extends AppError {
  constructor(email) {
    super(
      `User with email ${email} already exists`,
      409, // HTTP Conflict
      "USER_ALREADY_EXISTS",
    );
  }
}

// ERRORES DE PRODUCTOS
export class ProductNotFoundError extends AppError {
  constructor(id) {
    super(`Product not found with id: ${id}`, 404, "PRODUCT_NOT_FOUND");
  }
}

export class InsufficientStockError extends AppError {
  constructor(productName, requested, available) {
    super(
      `Insufficient stock for product "${productName}". Requested: ${requested}, Available: ${available}`,
      400, // HTTP Bad Request
      "INSUFFICIENT_STOCK",
    );
  }
}

// ERRORES DE PEDIDOS (ORDERS)
export class OrderNotFoundError extends AppError {
  constructor(id) {
    super(`Order not found with id: ${id}`, 404, "ORDER_NOT_FOUND");
  }
}

export class InvalidOrderStatusError extends AppError {
  constructor(status) {
    super(`Invalid order status: ${status}`, 400, "INVALID_ORDER_STATUS");
  }
}

// ERRORES DE REPARTIDORES (RIDERS)
export class RiderNotFoundError extends AppError {
  constructor(id) {
    super(`Rider not found with id: ${id}`, 404, "RIDER_NOT_FOUND");
  }
}

export class RiderNotAvailableError extends AppError {
  constructor(id) {
    super(`Rider with id ${id} is not available`, 400, "RIDER_NOT_AVAILABLE");
  }
}

// ERRORES DE ENTREGAS (DELIVERIES)
export class DeliveryNotFoundError extends AppError {
  constructor(id) {
    super(`Delivery not found with id: ${id}`, 404, "DELIVERY_NOT_FOUND");
  }
}

// ERRORES DEL MÓDULO DE MOCKS
export class InvalidMockQuantityError extends AppError {
  constructor(field, value) {
    super(
      `Invalid quantity for ${field}: ${value}. Must be a positive integer between 1 and 100.`,
      400,
      "INVALID_MOCK_QUANTITY",
    );
  }
}

export class MockGenerationError extends AppError {
  constructor(detail) {
    super(
      `Error during mock generation: ${detail}`,
      500, // HTTP Internal Server Error
      "MOCK_GENERATION_ERROR",
    );
  }
}

export class InsufficientDataForMockError extends AppError {
  constructor(detail) {
    super(
      `Insufficient data to generate mocks: ${detail}`,
      400,
      "INSUFFICIENT_DATA_FOR_MOCK",
    );
  }
}

export class FileRequiredError extends AppError {
  constructor() {
    super(
      "Se requiere un archivo para completar esta operación",
      400,
      "FILE_REQUIRED",
    );
  }
}

export class InvalidFileTypeError extends AppError {
  constructor(fileType) {
    super(
      `Tipo de archivo no permitido: ${fileType}. Solo se aceptan: JPG, PNG, PDF, DOC, DOCX`,
      400,
      "INVALID_FILE_TYPE",
    );
  }
}

export class FileTooLargeError extends AppError {
  constructor() {
    super(
      "El archivo supera el tamaño máximo permitido (5MB)",
      400,
      "FILE_TOO_LARGE",
    );
  }
}

export class InvalidDocumentTypeError extends AppError {
  constructor(docType) {
    super(
      `Tipo de documento inválido: ${docType}. Tipos permitidos: ID_CARD, PASSPORT, LICENSE, PROOF_OF_ADDRESS, RECEIPT, OTHER`,
      400,
      "INVALID_DOCUMENT_TYPE",
    );
  }
}

export class FileUploadError extends AppError {
  constructor(detail) {
    super(`Error al subir el archivo: ${detail}`, 500, "FILE_UPLOAD_ERROR");
  }
}
