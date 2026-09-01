import orderService from "../services/order.service.js";

export const getAllOrders = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const orders = await orderService.getAllOrders(page, limit);
  res.status(200).json({ success: true, data: orders });
};

export const getOrderById = async (req, res, next) => {
  const order = await orderService.getOrderById(req.params.id);
  res.status(200).json({ success: true, data: order });
};

export const getOrdersByUser = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const orders = await orderService.getOrdersByUser(
    req.params.userId,
    page,
    limit,
  );
  res.status(200).json({ success: true, data: orders });
};

export const createOrder = async (req, res, next) => {
  const { userId, products, deliveryAddress } = req.body;
  const order = await orderService.createOrder(
    userId,
    products,
    deliveryAddress,
  );
  res.status(201).json({ success: true, data: order });
};

export const updateOrderStatus = async (req, res, next) => {
  const order = await orderService.updateOrderStatus(
    req.params.id,
    req.body.status,
  );
  res.status(200).json({ success: true, data: order });
};

export const deleteOrder = async (req, res, next) => {
  await orderService.deleteOrder(req.params.id);
  res.status(200).json({ success: true, message: "Order deleted" });
};
