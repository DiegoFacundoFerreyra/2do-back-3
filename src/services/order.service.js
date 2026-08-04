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
  async getAllOrders() {
    return orderRepository.findAll();
  }

  async getOrderById(id) {
    const order = await orderRepository.findById(id);
    if (!order) throw new OrderNotFoundError(id);
    //Registrar pedido no encontrado
    logger.warning(`Pedido no encontrado con ID: ${id}`);
    return order;
  }

  async getOrdersByUser(userId) {
    return orderRepository.findByUser(userId);
  }

  async createOrder(userId, products, deliveryAddress) {
    let total = 0;
    const orderProducts = [];

    for (const item of products) {
      const product = await productRepository.findById(item.productId);
      if (!product) throw new ProductNotFoundError(item.productId);

      if (product.stock < item.quantity) {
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
    //Registrar pedido creado exitosamente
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
