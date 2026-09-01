import Order from "../models/order.model.js";

class OrderRepository {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Order.find()
      .skip(skip)
      .limit(limit)
      .populate("user", "-password")
      .populate("products.product")
      .sort({ createdAt: -1 });
  }

  async findById(id) {
    return Order.findById(id)
      .populate("user", "-password")
      .populate("products.product");
  }

  async findByUser(userId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Order.find({ user: userId })
      .skip(skip)
      .limit(limit)
      .populate("products.product")
      .sort({ createdAt: -1 });
  }

  async create(data) {
    const order = new Order(data);
    return order.save();
  }

  async update(id, data) {
    return Order.findByIdAndUpdate(id, data, { new: true })
      .populate("user", "-password")
      .populate("products.product");
  }

  async delete(id) {
    return Order.findByIdAndDelete(id);
  }
}

export default new OrderRepository();
