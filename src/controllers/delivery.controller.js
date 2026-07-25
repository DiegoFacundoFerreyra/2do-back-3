import deliveryService from "../services/delivery.service.js";

export const getAllDeliveries = async (req, res) => {
  try {
    const deliveries = await deliveryService.getAllDeliveries();
    res.status(200).json(deliveries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getDeliveryById = async (req, res) => {
  try {
    const delivery = await deliveryService.getDeliveryById(req.params.id);
    res.status(200).json(delivery);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const getDeliveryByOrder = async (req, res) => {
  try {
    const delivery = await deliveryService.getDeliveryByOrder(
      req.params.orderId,
    );
    res.status(200).json(delivery);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const createDelivery = async (req, res) => {
  try {
    const { orderId, riderId } = req.body;
    const delivery = await deliveryService.createDelivery(orderId, riderId);
    res.status(201).json(delivery);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateDeliveryStatus = async (req, res) => {
  try {
    const delivery = await deliveryService.updateDeliveryStatus(
      req.params.id,
      req.body.status,
    );
    res.status(200).json(delivery);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteDelivery = async (req, res) => {
  try {
    await deliveryService.deleteDelivery(req.params.id);
    res.status(200).json({ message: "Delivery deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
