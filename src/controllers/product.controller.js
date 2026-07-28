// ==============================================================================
// ARCHIVO: src/controllers/product.controller.js
// ROL: El "Mozo de la sección Productos". Su trabajo es atender al cliente.
// REGLA: Solo habla con el Service (Chef). NUNCA toca la base de datos directamente.
//        NUNCA usa try/catch (eso lo hace el middleware global errorHandler.js).
// ==============================================================================

// 1. IMPORT: Traemos al "Chef de Productos" para que cocine las respuestas.
import productService from "../services/product.service.js";

// --- OBTENER TODOS LOS PRODUCTOS ---
// Cuando el cliente hace GET /api/products, Express llama a esta función.
export const getAllProducts = async (req, res, next) => {
  // Paso A: Le pedimos al Chef que traiga la lista de productos.
  // Si algo falla, el error "sube" solo hasta el middleware global.
  const products = await productService.getAllProducts();

  // Paso B: Respondemos al cliente con código 200 (OK) y los datos.
  // Usamos { success: true, data: ... } para que todas las respuestas sean uniformes.
  res.status(200).json({ success: true, data: products });
};

// --- OBTENER PRODUCTOS DISPONIBLES ---
// Cuando el cliente hace GET /api/products/available
export const getAvailableProducts = async (req, res, next) => {
  // Le pedimos al Chef solo los productos que tienen stock y están disponibles.
  const products = await productService.getAvailableProducts();
  res.status(200).json({ success: true, data: products });
};

// --- OBTENER UN PRODUCTO POR ID ---
// Cuando el cliente hace GET /api/products/123
export const getProductById = async (req, res, next) => {
  // req.params.id contiene el ID que el cliente mandó en la URL.
  const product = await productService.getProductById(req.params.id);
  res.status(200).json({ success: true, data: product });
};

// --- CREAR UN NUEVO PRODUCTO ---
// Cuando el cliente hace POST /api/products
export const createProduct = async (req, res, next) => {
  // req.body contiene los datos del nuevo producto que el cliente envió.
  const product = await productService.createProduct(req.body);
  // Código 201 significa "Creado exitosamente".
  res.status(201).json({ success: true, data: product });
};

// --- ACTUALIZAR UN PRODUCTO ---
// Cuando el cliente hace PUT /api/products/123
export const updateProduct = async (req, res, next) => {
  // req.params.id = qué producto actualizar, req.body = con qué datos.
  const product = await productService.updateProduct(req.params.id, req.body);
  res.status(200).json({ success: true, data: product });
};

// --- ELIMINAR UN PRODUCTO ---
// Cuando el cliente hace DELETE /api/products/123
export const deleteProduct = async (req, res, next) => {
  await productService.deleteProduct(req.params.id);
  // Como no hay datos que devolver, mandamos un mensaje de confirmación.
  res.status(200).json({ success: true, message: "Product deleted" });
};
