// ==============================================================================
// ARCHIVO: src/docs/apiDocs.js
// ROL: Contiene todas las definiciones de la API: schemas, respuestas y endpoints.
// Incluye: Users, Products, Orders, Riders, Deliveries, Documents, Mocks, Logger
// ==============================================================================

// ============================================================================
// SECCIÓN 1: SCHEMAS REUTILIZABLES
// Son los "molde" de los objetos que usamos en toda la API.
// ============================================================================

const schemas = {
  // --- USUARIO ---
  User: {
    type: "object",
    properties: {
      _id: { type: "string", example: "60c72b2f9b1e8b001f8e4e1a" },
      name: { type: "string", example: "Juan Pérez" },
      email: { type: "string", format: "email", example: "juan@test.com" },
      password: { type: "string", example: "123456" },
      role: {
        type: "string",
        enum: ["ADMIN", "USER", "RIDER"],
        example: "USER",
      },
      address: { type: "string", example: "Av. Siempre Viva 123" },
      phone: { type: "string", example: "+5491112345678" },
      documents: {
        type: "array",
        items: { $ref: "#/components/schemas/Document" },
      },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },

  // --- DOCUMENTO (metadatos) ---
  Document: {
    type: "object",
    properties: {
      originalName: { type: "string", example: "dni.pdf" },
      storedName: {
        type: "string",
        example: "document-1625097600000-123456789.pdf",
      },
      path: {
        type: "string",
        example: "uploads/users/document-1625097600000-123456789.pdf",
      },
      mimetype: { type: "string", example: "application/pdf" },
      size: { type: "number", example: 245000 },
      documentType: {
        type: "string",
        enum: [
          "ID_CARD",
          "PASSPORT",
          "LICENSE",
          "PROOF_OF_ADDRESS",
          "RECEIPT",
          "OTHER",
        ],
        example: "ID_CARD",
      },
      uploadedAt: { type: "string", format: "date-time" },
    },
  },

  // --- PRODUCTO ---
  Product: {
    type: "object",
    properties: {
      _id: { type: "string", example: "60c72b2f9b1e8b001f8e4e1b" },
      name: { type: "string", example: "Laptop Gamer" },
      description: { type: "string", example: "Laptop de alto rendimiento" },
      price: { type: "number", example: 1500.0 },
      stock: { type: "integer", example: 10 },
      status: {
        type: "string",
        enum: ["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"],
        example: "AVAILABLE",
      },
      category: { type: "string", example: "Electrónica" },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },

  // --- ITEM DE PEDIDO (producto dentro de un pedido) ---
  OrderItem: {
    type: "object",
    properties: {
      product: { type: "string", example: "60c72b2f9b1e8b001f8e4e1b" },
      quantity: { type: "integer", example: 2 },
      price: { type: "number", example: 3000.0 },
    },
  },

  // --- PEDIDO ---
  Order: {
    type: "object",
    properties: {
      _id: { type: "string", example: "60c72b2f9b1e8b001f8e4e1c" },
      user: { $ref: "#/components/schemas/User" },
      products: {
        type: "array",
        items: { $ref: "#/components/schemas/OrderItem" },
      },
      total: { type: "number", example: 3000.0 },
      status: {
        type: "string",
        enum: ["PENDING", "CONFIRMED", "IN_PROGRESS", "DELIVERED", "CANCELLED"],
        example: "PENDING",
      },
      priority: {
        type: "string",
        enum: ["LOW", "MEDIUM", "HIGH", "URGENT"],
        example: "MEDIUM",
      },
      deliveryAddress: { type: "string", example: "Av. Siempre Viva 123" },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },

  // --- REPARTIDOR ---
  Rider: {
    type: "object",
    properties: {
      _id: { type: "string", example: "60c72b2f9b1e8b001f8e4e1d" },
      name: { type: "string", example: "Carlos Repartidor" },
      email: { type: "string", format: "email", example: "carlos@shipnow.com" },
      phone: { type: "string", example: "+5491112345678" },
      role: { type: "string", enum: ["RIDER"], example: "RIDER" },
      vehicle: { type: "string", example: "Motocicleta" },
      licensePlate: { type: "string", example: "AB123CD" },
      available: { type: "boolean", example: true },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },

  // --- COMPROBANTE DE ENTREGA (metadatos) ---
  Receipt: {
    type: "object",
    properties: {
      originalName: { type: "string", example: "foto-entrega.jpg" },
      storedName: {
        type: "string",
        example: "receipt-1625097600000-987654321.jpg",
      },
      path: {
        type: "string",
        example: "uploads/deliveries/receipt-1625097600000-987654321.jpg",
      },
      mimetype: { type: "string", example: "image/jpeg" },
      size: { type: "number", example: 512000 },
      uploadedAt: { type: "string", format: "date-time" },
    },
  },

  // --- ENTREGA ---
  Delivery: {
    type: "object",
    properties: {
      _id: { type: "string", example: "60c72b2f9b1e8b001f8e4e1e" },
      order: { $ref: "#/components/schemas/Order" },
      rider: { $ref: "#/components/schemas/Rider" },
      status: {
        type: "string",
        enum: ["ASSIGNED", "PICKED_UP", "IN_TRANSIT", "DELIVERED", "FAILED"],
        example: "ASSIGNED",
      },
      estimatedTime: { type: "string", format: "date-time" },
      deliveredAt: { type: "string", format: "date-time" },
      receipt: { $ref: "#/components/schemas/Receipt" },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },

  // --- RESPUESTA EXITOSA GENÉRICA ---
  SuccessResponse: {
    type: "object",
    properties: {
      success: { type: "boolean", example: true },
      data: { type: "object" },
    },
  },

  // --- RESPUESTA DE ERROR GENÉRICA ---
  ErrorResponse: {
    type: "object",
    properties: {
      success: { type: "boolean", example: false },
      error: {
        type: "object",
        properties: {
          code: { type: "string", example: "USER_NOT_FOUND" },
          message: {
            type: "string",
            example: "El usuario solicitado no existe",
          },
          details: { type: "string", example: "User not found with id: 123" },
        },
      },
    },
  },
};

// ============================================================================
// SECCIÓN 2: RESPUESTAS DE ERROR REUTILIZABLES
// ============================================================================

const responses = {
  NotFound: {
    description: "Recurso no encontrado",
    content: {
      "application/json": {
        schema: { $ref: "#/components/schemas/ErrorResponse" },
        example: {
          success: false,
          error: {
            code: "USER_NOT_FOUND",
            message: "El usuario solicitado no existe",
            details: "User not found with id: 123",
          },
        },
      },
    },
  },
  BadRequest: {
    description: "Datos inválidos",
    content: {
      "application/json": {
        schema: { $ref: "#/components/schemas/ErrorResponse" },
        example: {
          success: false,
          error: {
            code: "INSUFFICIENT_STOCK",
            message: "No hay suficiente stock del producto",
            details:
              "Insufficient stock for product 'Laptop'. Requested: 999, Available: 10",
          },
        },
      },
    },
  },
  Conflict: {
    description: "Conflicto (ej: email duplicado)",
    content: {
      "application/json": {
        schema: { $ref: "#/components/schemas/ErrorResponse" },
        example: {
          success: false,
          error: {
            code: "USER_ALREADY_EXISTS",
            message: "Ya existe un usuario con ese email",
            details: "User with email juan@test.com already exists",
          },
        },
      },
    },
  },
  InternalError: {
    description: "Error interno del servidor",
    content: {
      "application/json": {
        schema: { $ref: "#/components/schemas/ErrorResponse" },
        example: {
          success: false,
          error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Error interno del servidor",
            details: "Ocurrió un error inesperado",
          },
        },
      },
    },
  },
};

// ============================================================================
// SECCIÓN 3: ENDPOINTS (PATHS)
// Aquí documentamos cada ruta de la API.
// ============================================================================

const paths = {
  // ==================== USERS ====================
  "/api/users": {
    get: {
      tags: ["Users"],
      summary: "Obtener todos los usuarios",
      description:
        "Devuelve una lista de todos los usuarios registrados en el sistema.",
      responses: {
        200: {
          description: "Lista de usuarios obtenida exitosamente",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    post: {
      tags: ["Users"],
      summary: "Crear un nuevo usuario",
      description:
        "Crea un nuevo usuario en el sistema. El email debe ser único.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["name", "email", "password"],
              properties: {
                name: { type: "string", example: "Juan Pérez" },
                email: {
                  type: "string",
                  format: "email",
                  example: "juan@test.com",
                },
                password: { type: "string", example: "123456" },
                role: {
                  type: "string",
                  enum: ["ADMIN", "USER", "RIDER"],
                  example: "USER",
                },
                address: { type: "string", example: "Av. Siempre Viva 123" },
                phone: { type: "string", example: "+5491112345678" },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Usuario creado exitosamente",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
        409: { $ref: "#/components/responses/Conflict" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/users/{id}": {
    get: {
      tags: ["Users"],
      summary: "Obtener usuario por ID",
      description: "Devuelve un usuario específico por su ID.",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del usuario",
          schema: { type: "string", example: "60c72b2f9b1e8b001f8e4e1a" },
        },
      ],
      responses: {
        200: {
          description: "Usuario encontrado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    put: {
      tags: ["Users"],
      summary: "Actualizar usuario",
      description: "Actualiza los datos de un usuario existente.",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del usuario",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                name: { type: "string" },
                email: { type: "string", format: "email" },
                password: { type: "string" },
                role: { type: "string", enum: ["ADMIN", "USER", "RIDER"] },
                address: { type: "string" },
                phone: { type: "string" },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Usuario actualizado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    delete: {
      tags: ["Users"],
      summary: "Eliminar usuario",
      description: "Elimina un usuario del sistema.",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del usuario",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Usuario eliminado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "User deleted" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== PRODUCTS ====================
  "/api/products": {
    get: {
      tags: ["Products"],
      summary: "Obtener todos los productos",
      description: "Devuelve una lista de todos los productos.",
      responses: {
        200: {
          description: "Lista de productos",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Product" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    post: {
      tags: ["Products"],
      summary: "Crear un nuevo producto",
      description:
        "Crea un nuevo producto. Si el stock es 0, se marca como OUT_OF_STOCK automáticamente.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["name", "price", "stock"],
              properties: {
                name: { type: "string", example: "Laptop Gamer" },
                description: {
                  type: "string",
                  example: "Laptop de alto rendimiento",
                },
                price: { type: "number", example: 1500.0 },
                stock: { type: "integer", example: 10 },
                status: {
                  type: "string",
                  enum: ["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"],
                },
                category: { type: "string", example: "Electrónica" },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Producto creado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Product" },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/products/available": {
    get: {
      tags: ["Products"],
      summary: "Obtener productos disponibles",
      description:
        "Devuelve solo los productos con stock mayor a 0 y status AVAILABLE.",
      responses: {
        200: {
          description: "Lista de productos disponibles",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Product" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/products/{id}": {
    get: {
      tags: ["Products"],
      summary: "Obtener producto por ID",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del producto",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Producto encontrado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Product" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    put: {
      tags: ["Products"],
      summary: "Actualizar producto",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del producto",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                name: { type: "string" },
                description: { type: "string" },
                price: { type: "number" },
                stock: { type: "integer" },
                status: {
                  type: "string",
                  enum: ["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"],
                },
                category: { type: "string" },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Producto actualizado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Product" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    delete: {
      tags: ["Products"],
      summary: "Eliminar producto",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del producto",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Producto eliminado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "Product deleted" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== ORDERS ====================
  "/api/orders": {
    get: {
      tags: ["Orders"],
      summary: "Obtener todos los pedidos",
      description:
        "Devuelve todos los pedidos con sus usuarios y productos relacionados.",
      responses: {
        200: {
          description: "Lista de pedidos",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Order" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    post: {
      tags: ["Orders"],
      summary: "Crear un nuevo pedido",
      description:
        "Crea un pedido. Valida stock de productos y descuenta automáticamente.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["userId", "products", "deliveryAddress"],
              properties: {
                userId: { type: "string", example: "60c72b2f9b1e8b001f8e4e1a" },
                products: {
                  type: "array",
                  items: {
                    type: "object",
                    required: ["productId", "quantity"],
                    properties: {
                      productId: {
                        type: "string",
                        example: "60c72b2f9b1e8b001f8e4e1b",
                      },
                      quantity: { type: "integer", example: 2 },
                    },
                  },
                },
                deliveryAddress: {
                  type: "string",
                  example: "Av. Siempre Viva 123",
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Pedido creado exitosamente",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Order" },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/orders/user/{userId}": {
    get: {
      tags: ["Orders"],
      summary: "Obtener pedidos de un usuario",
      parameters: [
        {
          name: "userId",
          in: "path",
          required: true,
          description: "ID del usuario",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Pedidos del usuario",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Order" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/orders/{id}": {
    get: {
      tags: ["Orders"],
      summary: "Obtener pedido por ID",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del pedido",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Pedido encontrado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Order" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    delete: {
      tags: ["Orders"],
      summary: "Eliminar pedido",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del pedido",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Pedido eliminado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "Order deleted" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/orders/{id}/status": {
    put: {
      tags: ["Orders"],
      summary: "Actualizar estado de un pedido",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del pedido",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["status"],
              properties: {
                status: {
                  type: "string",
                  enum: [
                    "PENDING",
                    "CONFIRMED",
                    "IN_PROGRESS",
                    "DELIVERED",
                    "CANCELLED",
                  ],
                  example: "CONFIRMED",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Estado actualizado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Order" },
                },
              },
            },
          },
        },
        400: {
          description: "Estado inválido",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "INVALID_ORDER_STATUS",
                  message: "El estado del pedido no es válido",
                  details: "Invalid order status: INVALID_STATUS",
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== RIDERS ====================
  "/api/riders": {
    get: {
      tags: ["Riders"],
      summary: "Obtener todos los repartidores",
      responses: {
        200: {
          description: "Lista de repartidores",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Rider" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    post: {
      tags: ["Riders"],
      summary: "Crear un nuevo repartidor",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["name", "email", "phone"],
              properties: {
                name: { type: "string", example: "Carlos Repartidor" },
                email: {
                  type: "string",
                  format: "email",
                  example: "carlos@shipnow.com",
                },
                phone: { type: "string", example: "+5491112345678" },
                vehicle: { type: "string", example: "Motocicleta" },
                licensePlate: { type: "string", example: "AB123CD" },
                available: { type: "boolean", example: true },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Repartidor creado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Rider" },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
        409: { $ref: "#/components/responses/Conflict" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/riders/available": {
    get: {
      tags: ["Riders"],
      summary: "Obtener repartidores disponibles",
      description: "Devuelve solo los repartidores con available: true.",
      responses: {
        200: {
          description: "Lista de repartidores disponibles",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Rider" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/riders/{id}": {
    get: {
      tags: ["Riders"],
      summary: "Obtener repartidor por ID",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del repartidor",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Repartidor encontrado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Rider" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    put: {
      tags: ["Riders"],
      summary: "Actualizar repartidor",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del repartidor",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                name: { type: "string" },
                email: { type: "string", format: "email" },
                phone: { type: "string" },
                vehicle: { type: "string" },
                licensePlate: { type: "string" },
                available: { type: "boolean" },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Repartidor actualizado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Rider" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    delete: {
      tags: ["Riders"],
      summary: "Eliminar repartidor",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del repartidor",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Repartidor eliminado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "Rider deleted" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== DELIVERIES ====================
  "/api/deliveries": {
    get: {
      tags: ["Deliveries"],
      summary: "Obtener todas las entregas",
      responses: {
        200: {
          description: "Lista de entregas",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Delivery" },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    post: {
      tags: ["Deliveries"],
      summary: "Crear una nueva entrega",
      description: "Asigna un repartidor a un pedido para crear una entrega.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["orderId", "riderId"],
              properties: {
                orderId: {
                  type: "string",
                  example: "60c72b2f9b1e8b001f8e4e1c",
                },
                riderId: {
                  type: "string",
                  example: "60c72b2f9b1e8b001f8e4e1d",
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Entrega creada",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Delivery" },
                },
              },
            },
          },
        },
        400: {
          description: "Repartidor no disponible",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "RIDER_NOT_AVAILABLE",
                  message: "El repartidor no está disponible",
                  details: "Rider with id 123 is not available",
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/deliveries/order/{orderId}": {
    get: {
      tags: ["Deliveries"],
      summary: "Obtener entrega por pedido",
      parameters: [
        {
          name: "orderId",
          in: "path",
          required: true,
          description: "ID del pedido",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Entrega encontrada",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Delivery" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/deliveries/{id}": {
    get: {
      tags: ["Deliveries"],
      summary: "Obtener entrega por ID",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID de la entrega",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Entrega encontrada",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Delivery" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    put: {
      tags: ["Deliveries"],
      summary: "Actualizar estado de entrega",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID de la entrega",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["status"],
              properties: {
                status: {
                  type: "string",
                  enum: [
                    "ASSIGNED",
                    "PICKED_UP",
                    "IN_TRANSIT",
                    "DELIVERED",
                    "FAILED",
                  ],
                  example: "IN_TRANSIT",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Estado actualizado",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: { $ref: "#/components/schemas/Delivery" },
                },
              },
            },
          },
        },
        400: {
          description: "Estado inválido",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "INVALID_DELIVERY_STATUS",
                  message: "El estado de la entrega no es válido",
                  details: "Invalid delivery status: INVALID",
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    delete: {
      tags: ["Deliveries"],
      summary: "Eliminar entrega",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID de la entrega",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Entrega eliminada",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "Delivery deleted" },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== DOCUMENTS ====================
  "/api/documents/users/{id}": {
    post: {
      tags: ["Documents"],
      summary: "Subir documento de usuario",
      description:
        "Sube un documento (PDF, imagen) y lo asocia a un usuario. El archivo se guarda en el servidor y solo se registran sus metadatos en la base de datos.",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del usuario",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              required: ["document", "documentType"],
              properties: {
                document: {
                  type: "string",
                  format: "binary",
                  description:
                    "Archivo del documento (PDF, JPG, PNG, DOC, DOCX). Máximo 5MB.",
                },
                documentType: {
                  type: "string",
                  enum: [
                    "ID_CARD",
                    "PASSPORT",
                    "LICENSE",
                    "PROOF_OF_ADDRESS",
                    "RECEIPT",
                    "OTHER",
                  ],
                  description: "Tipo de documento a subir",
                  example: "ID_CARD",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Documento subido exitosamente",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: {
                    type: "string",
                    example: "Documento subido exitosamente",
                  },
                  data: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
        400: {
          description: "Archivo requerido, tipo inválido o tamaño excedido",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "FILE_REQUIRED",
                  message:
                    "Se requiere un archivo para completar esta operación",
                  details: "No file provided",
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
    get: {
      tags: ["Documents"],
      summary: "Obtener documentos de un usuario",
      description: "Devuelve la lista de documentos asociados a un usuario.",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID del usuario",
          schema: { type: "string" },
        },
      ],
      responses: {
        200: {
          description: "Lista de documentos del usuario",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Document" },
                  },
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/documents/deliveries/{id}": {
    post: {
      tags: ["Documents"],
      summary: "Subir comprobante de entrega",
      description:
        "Sube un comprobante (foto, PDF) y lo asocia a una entrega. El archivo se guarda en el servidor y solo se registran sus metadatos en la base de datos.",
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "ID de la entrega",
          schema: { type: "string" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              required: ["receipt"],
              properties: {
                receipt: {
                  type: "string",
                  format: "binary",
                  description:
                    "Archivo del comprobante (PDF, JPG, PNG). Máximo 5MB.",
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Comprobante subido exitosamente",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: {
                    type: "string",
                    example: "Comprobante subido exitosamente",
                  },
                  data: { $ref: "#/components/schemas/Delivery" },
                },
              },
            },
          },
        },
        400: {
          description: "Archivo requerido o tipo inválido",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "FILE_REQUIRED",
                  message:
                    "Se requiere un archivo para completar esta operación",
                  details: "No file provided",
                },
              },
            },
          },
        },
        404: { $ref: "#/components/responses/NotFound" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== MOCKS ====================
  "/api/mocks/users": {
    get: {
      tags: ["Mocks"],
      summary: "Generar usuarios mock (sin guardar)",
      description:
        "Genera datos simulados de usuarios en memoria. NO los guarda en la base de datos.",
      parameters: [
        {
          name: "count",
          in: "query",
          required: false,
          description: "Cantidad de usuarios a generar (1-100)",
          schema: { type: "integer", example: 10, minimum: 1, maximum: 100 },
        },
      ],
      responses: {
        200: {
          description: "Usuarios mock generados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
          },
        },
        400: {
          description: "Cantidad inválida",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "INVALID_MOCK_QUANTITY",
                  message:
                    "La cantidad de mocks debe ser un número positivo entre 1 y 100",
                  details:
                    "Invalid quantity for users: -5. Must be a positive integer between 1 and 100.",
                },
              },
            },
          },
        },
      },
    },
  },

  "/api/mocks/products": {
    get: {
      tags: ["Mocks"],
      summary: "Generar productos mock (sin guardar)",
      description:
        "Genera datos simulados de productos en memoria. NO los guarda en la base de datos.",
      parameters: [
        {
          name: "count",
          in: "query",
          required: false,
          description: "Cantidad de productos a generar (1-100)",
          schema: { type: "integer", example: 20, minimum: 1, maximum: 100 },
        },
      ],
      responses: {
        200: {
          description: "Productos mock generados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Product" },
                  },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
      },
    },
  },

  "/api/mocks/riders": {
    get: {
      tags: ["Mocks"],
      summary: "Generar repartidores mock (sin guardar)",
      description:
        "Genera datos simulados de repartidores en memoria. NO los guarda en la base de datos.",
      parameters: [
        {
          name: "count",
          in: "query",
          required: false,
          description: "Cantidad de repartidores a generar (1-100)",
          schema: { type: "integer", example: 5, minimum: 1, maximum: 100 },
        },
      ],
      responses: {
        200: {
          description: "Repartidores mock generados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Rider" },
                  },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
      },
    },
  },

  "/api/mocks/seed/users": {
    post: {
      tags: ["Mocks"],
      summary: "Insertar usuarios mock en la base de datos",
      description: "Genera y guarda usuarios de prueba en MongoDB.",
      requestBody: {
        required: false,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                count: {
                  type: "integer",
                  example: 10,
                  minimum: 1,
                  maximum: 100,
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Usuarios creados en la base de datos",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "10 users created" },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
          },
        },
        400: {
          description: "Cantidad inválida",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "INVALID_MOCK_QUANTITY",
                  message:
                    "La cantidad de mocks debe ser un número positivo entre 1 y 100",
                  details: "Invalid quantity for users: -5",
                },
              },
            },
          },
        },
        409: { $ref: "#/components/responses/Conflict" },
        500: {
          description: "Error al generar mocks",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "MOCK_GENERATION_ERROR",
                  message: "Error al generar datos de prueba",
                  details: "Error during mock generation: ...",
                },
              },
            },
          },
        },
      },
    },
  },

  "/api/mocks/seed/products": {
    post: {
      tags: ["Mocks"],
      summary: "Insertar productos mock en la base de datos",
      description: "Genera y guarda productos de prueba en MongoDB.",
      requestBody: {
        required: false,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                count: {
                  type: "integer",
                  example: 20,
                  minimum: 1,
                  maximum: 100,
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Productos creados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "20 products created" },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Product" },
                  },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/mocks/seed/riders": {
    post: {
      tags: ["Mocks"],
      summary: "Insertar repartidores mock en la base de datos",
      description: "Genera y guarda repartidores de prueba en MongoDB.",
      requestBody: {
        required: false,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                count: {
                  type: "integer",
                  example: 5,
                  minimum: 1,
                  maximum: 100,
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Repartidores creados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "5 riders created" },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Rider" },
                  },
                },
              },
            },
          },
        },
        400: { $ref: "#/components/responses/BadRequest" },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/mocks/seed/orders": {
    post: {
      tags: ["Mocks"],
      summary: "Insertar pedidos mock en la base de datos",
      description:
        "Genera pedidos de prueba. Requiere que existan al menos 1 usuario y 1 producto en la BD.",
      requestBody: {
        required: false,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                count: {
                  type: "integer",
                  example: 5,
                  minimum: 1,
                  maximum: 100,
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Pedidos creados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "5 orders created" },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Order" },
                  },
                },
              },
            },
          },
        },
        400: {
          description: "Datos insuficientes o cantidad inválida",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "INSUFFICIENT_DATA_FOR_MOCK",
                  message:
                    "No hay suficientes datos en la base para generar los mocks",
                  details: "Need at least 1 user and 1 product in DB",
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/mocks/seed/deliveries": {
    post: {
      tags: ["Mocks"],
      summary: "Insertar entregas mock en la base de datos",
      description:
        "Genera entregas de prueba. Requiere que existan al menos 1 pedido y 1 repartidor disponible.",
      requestBody: {
        required: false,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                count: {
                  type: "integer",
                  example: 5,
                  minimum: 1,
                  maximum: 100,
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Entregas creadas",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "5 deliveries created" },
                  data: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Delivery" },
                  },
                },
              },
            },
          },
        },
        400: {
          description: "Datos insuficientes",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: {
                success: false,
                error: {
                  code: "INSUFFICIENT_DATA_FOR_MOCK",
                  message:
                    "No hay suficientes datos en la base para generar los mocks",
                  details: "Need at least 1 order and 1 available rider in DB",
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  "/api/mocks/seed/all": {
    post: {
      tags: ["Mocks"],
      summary: "Seed completo (usuarios, productos y repartidores)",
      description:
        "Genera y guarda 10 usuarios, 20 productos y 5 repartidores de prueba.",
      responses: {
        201: {
          description: "Seed completo",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: { type: "string", example: "Seed complete" },
                  data: {
                    type: "object",
                    properties: {
                      users: { type: "integer", example: 10 },
                      products: { type: "integer", example: 20 },
                      riders: { type: "integer", example: 5 },
                    },
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },

  // ==================== LOGGER ====================
  "/api/logger/test": {
    get: {
      tags: ["Logger"],
      summary: "Endpoint de prueba del logger",
      description: `
         **Herramienta de validación, NO es funcionalidad de negocio.**
        
        Genera un log de cada nivel (debug, http, info, warning, error, fatal) 
        para verificar que el sistema de logging funciona correctamente.
        
        Los logs aparecen en:
        - La consola del servidor (con colores)
        - El archivo /logs/combined-YYYY-MM-DD.log (todos los niveles)
        - El archivo /logs/error-YYYY-MM-DD.log (solo error y fatal)
      `,
      responses: {
        200: {
          description: "Logs de prueba generados",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  message: {
                    type: "string",
                    example:
                      "Logs de prueba generados. Revisá la consola y la carpeta /logs",
                  },
                  levels: {
                    type: "array",
                    items: { type: "string" },
                    example: [
                      "debug",
                      "http",
                      "info",
                      "warning",
                      "error",
                      "fatal",
                    ],
                  },
                },
              },
            },
          },
        },
        500: { $ref: "#/components/responses/InternalError" },
      },
    },
  },
};

export const apiDocs = {
  schemas,
  responses,
  paths,
};
