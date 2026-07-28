import deliveryRepository from "../repositories/delivery.repository.js";
import riderRepository from "../repositories/rider.repository.js";
import { DELIVERY_STATUS } from "../constants/index.js";
import {
  DeliveryNotFoundError,
  RiderNotFoundError,
  RiderNotAvailableError,
} from "../errors/domainErrors.js";

class DeliveryService {
  async getAllDeliveries() {
    return deliveryRepository.findAll();
  }

  async getDeliveryById(id) {
    const delivery = await deliveryRepository.findById(id);
    // 👇 CAMBIO
    if (!delivery) throw new DeliveryNotFoundError(id);
    return delivery;
  }

  async getDeliveryByOrder(orderId) {
    return deliveryRepository.findByOrder(orderId);
  }

  async createDelivery(orderId, riderId) {
    const rider = await riderRepository.findById(riderId);
    if (!rider) throw new RiderNotFoundError(riderId);
    if (!rider.available) throw new RiderNotAvailableError(riderId);

    const estimatedTime = new Date(Date.now() + 30 * 60 * 1000);

    return deliveryRepository.create({
      order: orderId,
      rider: riderId,
      status: DELIVERY_STATUS.ASSIGNED,
      estimatedTime,
    });
  }

  async updateDeliveryStatus(id, status) {
    const updateData = { status };
    if (status === DELIVERY_STATUS.DELIVERED) {
      updateData.deliveredAt = new Date();
    }
    return deliveryRepository.update(id, updateData);
  }

  async deleteDelivery(id) {
    return deliveryRepository.delete(id);
  }
}

export default new DeliveryService();
