//Aquí guardamos las palabras prohibidas de escribir a mano. Evita errores de tipeo.

// Congelamos los objetos para que NADIE pueda cambiarlos por accidente.
export const USER_ROLES = Object.freeze({
  ADMIN: "ADMIN",
  USER: "USER",
  RIDER: "RIDER",
});

export const PRODUCT_STATUS = Object.freeze({
  AVAILABLE: "AVAILABLE",
  OUT_OF_STOCK: "OUT_OF_STOCK",
  DISCONTINUED: "DISCONTINUED",
});

export const ORDER_STATUS = Object.freeze({
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  IN_PROGRESS: "IN_PROGRESS",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
});

export const ORDER_PRIORITY = Object.freeze({
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
  URGENT: "URGENT",
});

export const DELIVERY_STATUS = Object.freeze({
  ASSIGNED: "ASSIGNED",
  PICKED_UP: "PICKED_UP",
  IN_TRANSIT: "IN_TRANSIT",
  DELIVERED: "DELIVERED",
  FAILED: "FAILED",
});

//Tipos de documentos permitidos
export const DOCUMENT_TYPES = Object.freeze({
  ID_CARD: "ID_CARD", // Documento de identidad
  PASSPORT: "PASSPORT", // Pasaporte
  LICENSE: "LICENSE", // Licencia de conducir
  PROOF_OF_ADDRESS: "PROOF_OF_ADDRESS", // Comprobante de domicilio
  RECEIPT: "RECEIPT", // Comprobante de pago/entrega
  OTHER: "OTHER", // Otro
});
