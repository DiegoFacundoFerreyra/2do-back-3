import Product from "../models/product.model.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductRepository {
  async findAll(filters = {}) {
    return Product.find(filters);
  }

  async findAvailable() {
    return Product.find({
      status: PRODUCT_STATUS.AVAILABLE,
      stock: { $gt: 0 },
    });
  }

  async findById(id) {
    return Product.findById(id);
  }

  async create(data) {
    const product = new Product(data);
    return product.save();
  }

  async update(id, data) {
    return Product.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Product.findByIdAndDelete(id);
  }

  async decreaseStock(id, quantity) {
    return Product.findByIdAndUpdate(
      id,
      { $inc: { stock: -quantity } },
      { new: true },
    );
  }
}

export default new ProductRepository();
