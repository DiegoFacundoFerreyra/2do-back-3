import orderRepository from "../repositories/order.repository.js";
import productRepository from "../repositories/product.repository.js";
import { ORDER_STATUS } from "../constants/index.js";
import {
  OrderNotFoundError,
  InsufficientStockError,
  ProductNotFoundError,
} from "../errors/domainErrors.js";
import logger from "../config/logger.js";

class OrderService {
  async getAllOrders(page = 1, limit = 10) {
    return orderRepository.findAll(page, limit);
  }

  async getOrderById(id) {
    const order = await orderRepository.findById(id);
    if (!order) {
      logger.warning(`Pedido no encontrado con ID: ${id}`);
      throw new OrderNotFoundError(id);
    }
    return order;
  }

  async getOrdersByUser(userId, page = 1, limit = 10) {
    return orderRepository.findByUser(userId, page, limit);
  }

  async createOrder(userId, products, deliveryAddress) {
    let total = 0;
    const orderProducts = [];

    for (const item of products) {
      const product = await productRepository.findById(item.productId);
      if (!product) {
        logger.warning(`Producto no encontrado para pedido: ${item.productId}`);
        throw new ProductNotFoundError(item.productId);
      }

      if (product.stock < item.quantity) {
        logger.warning(
          `Stock insuficiente para producto ${product.name}: solicitado ${item.quantity}, disponible ${product.stock}`,
        );
        throw new InsufficientStockError(
          product.name,
          item.quantity,
          product.stock,
        );
      }

      const price = product.price * item.quantity;
      total += price;
      orderProducts.push({
        product: product._id,
        quantity: item.quantity,
        price,
      });

      await productRepository.decreaseStock(product._id, item.quantity);
    }

    const orderData = {
      user: userId,
      products: orderProducts,
      total,
      deliveryAddress,
      status: ORDER_STATUS.PENDING,
    };

    const order = await orderRepository.create(orderData);
    logger.info(`Pedido creado exitosamente con ID: ${order._id}`);
    return order;
  }

  async updateOrderStatus(id, status) {
    return orderRepository.update(id, { status });
  }

  async deleteOrder(id) {
    return orderRepository.delete(id);
  }
}

export default new OrderService();
