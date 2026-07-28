import productRepository from "../repositories/product.repository.js";
import { PRODUCT_STATUS } from "../constants/index.js";
import {
  ProductNotFoundError,
  InsufficientStockError,
} from "../errors/domainErrors.js";

class ProductService {
  async getAllProducts() {
    return productRepository.findAll();
  }

  async getAvailableProducts() {
    return productRepository.findAvailable();
  }

  async getProductById(id) {
    const product = await productRepository.findById(id);
    // 👇 CAMBIO
    if (!product) throw new ProductNotFoundError(id);
    return product;
  }

  async createProduct(data) {
    if (data.stock === 0) {
      data.status = PRODUCT_STATUS.OUT_OF_STOCK;
    }
    return productRepository.create(data);
  }

  async updateProduct(id, data) {
    if (data.stock !== undefined) {
      data.status =
        data.stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK;
    }
    return productRepository.update(id, data);
  }

  async deleteProduct(id) {
    return productRepository.delete(id);
  }
}

export default new ProductService();
