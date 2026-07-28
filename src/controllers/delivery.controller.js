// ROL: El "Mozo de la sección Entregas". Atiende todo lo de Deliveries.
// REGLA: Solo habla con deliveryService. Sin try/catch, sin tocar la base de datos.

// IMPORT: Traemos al "Chef de Entregas".
import deliveryService from "../services/delivery.service.js";

//OBTENER TODAS LAS ENTREGAS
export const getAllDeliveries = async (req, res, next) => {
  const deliveries = await deliveryService.getAllDeliveries();
  res.status(200).json({ success: true, data: deliveries });
};

//OBTENER UNA ENTREGA POR ID
export const getDeliveryById = async (req, res, next) => {
  const delivery = await deliveryService.getDeliveryById(req.params.id);
  res.status(200).json({ success: true, data: delivery });
};

//OBTENER LA ENTREGA ASOCIADA A UN PEDIDO
// Cuando el cliente hace GET /api/deliveries/order/123
export const getDeliveryByOrder = async (req, res, next) => {
  // req.params.orderId es el ID del pedido del cual queremos saber la entrega.
  const delivery = await deliveryService.getDeliveryByOrder(req.params.orderId);
  res.status(200).json({ success: true, data: delivery });
};

//REAR UNA NUEVA ENTREGA
// Cuando el cliente hace POST /api/deliveries
export const createDelivery = async (req, res, next) => {
  // Para crear una entrega necesitamos: qué pedido entregar y qué repartidor lo hace.
  const { orderId, riderId } = req.body;

  const delivery = await deliveryService.createDelivery(orderId, riderId);
  res.status(201).json({ success: true, data: delivery });
};

//ACTUALIZAR EL ESTADO DE UNA ENTREGA
// Cuando el cliente hace PUT /api/deliveries/123/status
export const updateDeliveryStatus = async (req, res, next) => {
  // req.params.id = qué entrega, req.body.status = nuevo estado (ej: "IN_TRANSIT").
  const delivery = await deliveryService.updateDeliveryStatus(
    req.params.id,
    req.body.status,
  );
  res.status(200).json({ success: true, data: delivery });
};

//ELIMINAR UNA ENTREGA
export const deleteDelivery = async (req, res, next) => {
  await deliveryService.deleteDelivery(req.params.id);
  res.status(200).json({ success: true, message: "Delivery deleted" });
};
