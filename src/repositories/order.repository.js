import Order from "../models/order.model.js";

class OrderRepository {
  async findAll(filters = {}) {
    return Order.find(filters).populate("user").populate("products.product");
  }

  async findById(id) {
    return Order.findById(id).populate("user").populate("products.product");
  }

  async findByUser(userId) {
    return Order.find({ user: userId }).populate("products.product");
  }

  async create(data) {
    const order = new Order(data);
    return order.save();
  }

  async update(id, data) {
    return Order.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Order.findByIdAndDelete(id);
  }
}

export default new OrderRepository();
