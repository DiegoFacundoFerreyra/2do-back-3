//Es un "diccionario" que mapea códigos de error a mensajes en español (o inglés). Sirve para tener todos los mensajes en un solo lugar.
//Por qué lo necesitamos? Si mañana querés cambiar el mensaje de "User not found" a "Usuario no encontrado", lo cambiás en UN solo lugar, no en 10 archivos.
// Este objeto contiene todos los mensajes de error del sistema.
// La clave es el código del error, el valor es el mensaje.

export const ERROR_DICTIONARY = {
  // Usuarios
  USER_NOT_FOUND: "El usuario solicitado no existe",
  USER_ALREADY_EXISTS: "Ya existe un usuario con ese email",

  // Productos
  PRODUCT_NOT_FOUND: "El producto solicitado no existe",
  INSUFFICIENT_STOCK: "No hay suficiente stock del producto",

  // Pedidos
  ORDER_NOT_FOUND: "El pedido solicitado no existe",
  INVALID_ORDER_STATUS: "El estado del pedido no es válido",

  // Repartidores
  RIDER_NOT_FOUND: "El repartidor solicitado no existe",
  RIDER_NOT_AVAILABLE: "El repartidor no está disponible",

  // Entregas
  DELIVERY_NOT_FOUND: "La entrega solicitada no existe",

  // Mocks
  INVALID_MOCK_QUANTITY:
    "La cantidad de mocks debe ser un número positivo entre 1 y 100",
  MOCK_GENERATION_ERROR: "Error al generar datos de prueba",
  INSUFFICIENT_DATA_FOR_MOCK:
    "No hay suficientes datos en la base para generar los mocks",

  // Errores generales
  INTERNAL_SERVER_ERROR: "Error interno del servidor",
  VALIDATION_ERROR: "Error de validación en los datos enviados",
  NOT_FOUND: "Recurso no encontrado",
};

// Función auxiliar para obtener el mensaje de un código
export const getErrorMessage = (code) => {
  return ERROR_DICTIONARY[code] || ERROR_DICTIONARY.INTERNAL_SERVER_ERROR;
};
