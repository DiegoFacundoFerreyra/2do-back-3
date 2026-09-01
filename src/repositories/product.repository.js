import Product from "../models/product.model.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductRepository {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Product.find().skip(skip).limit(limit).sort({ createdAt: -1 });
  }

  async findAvailable(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Product.find({ status: PRODUCT_STATUS.AVAILABLE })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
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
