import Delivery from "../models/delivery.model.js";

class DeliveryRepository {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Delivery.find()
      .skip(skip)
      .limit(limit)
      .populate("order")
      .populate("rider")
      .sort({ createdAt: -1 });
  }

  async findById(id) {
    return Delivery.findById(id).populate("order").populate("rider");
  }

  async findByOrder(orderId) {
    return Delivery.findOne({ order: orderId })
      .populate("order")
      .populate("rider");
  }

  async create(data) {
    const delivery = new Delivery(data);
    return delivery.save();
  }

  async update(id, data) {
    return Delivery.findByIdAndUpdate(id, data, { new: true })
      .populate("order")
      .populate("rider");
  }

  async delete(id) {
    return Delivery.findByIdAndDelete(id);
  }
}

export default new DeliveryRepository();
