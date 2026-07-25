import Delivery from "../models/delivery.model.js";

class DeliveryRepository {
  async findAll(filters = {}) {
    return Delivery.find(filters).populate("order").populate("rider");
  }

  async findById(id) {
    return Delivery.findById(id).populate("order").populate("rider");
  }

  async findByOrder(orderId) {
    return Delivery.findOne({ order: orderId }).populate("rider");
  }

  async create(data) {
    const delivery = new Delivery(data);
    return delivery.save();
  }

  async update(id, data) {
    return Delivery.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Delivery.findByIdAndDelete(id);
  }
}

export default new DeliveryRepository();
