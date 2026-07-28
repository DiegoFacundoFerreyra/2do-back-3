// Esta es la clase base. Todos los errores personalizados van a heredar de acá.
class AppError extends Error {
  // constructor recibe: mensaje, código HTTP (404, 400, etc.), y un código interno (USER_NOT_FOUND)
  constructor(message, statusCode, code) {
    super(message); // Llamamos al constructor padre (Error) con el mensaje
    this.statusCode = statusCode; // Código HTTP (404, 400, 500...)
    this.code = code; // Código interno legible (USER_NOT_FOUND, INVALID_QUANTITY...)
    this.isOperational = true; // Marca que este error es "esperado", no un bug del sistema
  }
}

export default AppError;
