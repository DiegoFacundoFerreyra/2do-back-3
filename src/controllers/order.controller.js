// ROL: El "Mozo de la sección Pedidos". Atiende todo lo relacionado con órdenes.
// REGLA: Solo habla con orderService. Si hay error, lo deja subir al middleware.

//Traemos al "Chef de Pedidos".
import orderService from "../services/order.service.js";

//OBTENER TODOS LOS PEDIDOS
export const getAllOrders = async (req, res, next) => {
  const orders = await orderService.getAllOrders();
  res.status(200).json({ success: true, data: orders });
};

//OBTENER UN PEDIDO POR ID
export const getOrderById = async (req, res, next) => {
  const order = await orderService.getOrderById(req.params.id);
  res.status(200).json({ success: true, data: order });
};

// OBTENER PEDIDOS DE UN USUARIO ESPECÍFICO
// Cuando el cliente hace GET /api/orders/user/123
export const getOrdersByUser = async (req, res, next) => {
  // req.params.userId es el ID del usuario que viene en la URL.
  const orders = await orderService.getOrdersByUser(req.params.userId);
  res.status(200).json({ success: true, data: orders });
};

// --- CREAR UN NUEVO PEDIDO ---
// Cuando el cliente hace POST /api/orders
export const createOrder = async (req, res, next) => {
  // Extraemos del body los datos necesarios: quién pide, qué productos, y a dónde enviar.
  const { userId, products, deliveryAddress } = req.body;

  // Le pasamos esos 3 datos al Chef para que cocine el pedido.
  const order = await orderService.createOrder(
    userId,
    products,
    deliveryAddress,
  );

  // Código 201 = creado exitosamente.
  res.status(201).json({ success: true, data: order });
};

//ACTUALIZAR EL ESTADO DE UN PEDIDO
// Cuando el cliente hace PUT /api/orders/123/status
export const updateOrderStatus = async (req, res, next) => {
  // req.params.id = qué pedido, req.body.status = nuevo estado (ej: "CONFIRMED").
  const order = await orderService.updateOrderStatus(
    req.params.id,
    req.body.status,
  );
  res.status(200).json({ success: true, data: order });
};

//ELIMINAR UN PEDIDO
export const deleteOrder = async (req, res, next) => {
  await orderService.deleteOrder(req.params.id);
  res.status(200).json({ success: true, message: "Order deleted" });
};
