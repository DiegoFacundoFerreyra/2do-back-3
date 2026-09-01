import deliveryService from "../services/delivery.service.js";

export const getAllDeliveries = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const deliveries = await deliveryService.getAllDeliveries(page, limit);
  res.status(200).json({ success: true, data: deliveries });
};

export const getDeliveryById = async (req, res, next) => {
  const delivery = await deliveryService.getDeliveryById(req.params.id);
  res.status(200).json({ success: true, data: delivery });
};

export const getDeliveryByOrder = async (req, res, next) => {
  const delivery = await deliveryService.getDeliveryByOrder(req.params.orderId);
  res.status(200).json({ success: true, data: delivery });
};

export const createDelivery = async (req, res, next) => {
  const { orderId, riderId } = req.body;
  const delivery = await deliveryService.createDelivery(orderId, riderId);
  res.status(201).json({ success: true, data: delivery });
};

export const updateDeliveryStatus = async (req, res, next) => {
  const delivery = await deliveryService.updateDeliveryStatus(
    req.params.id,
    req.body.status,
  );
  res.status(200).json({ success: true, data: delivery });
};

export const deleteDelivery = async (req, res, next) => {
  await deliveryService.deleteDelivery(req.params.id);
  res.status(200).json({ success: true, message: "Delivery deleted" });
};
