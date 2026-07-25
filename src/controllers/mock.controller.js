import {
  generateMockUsers,
  generateMockProducts,
  generateMockRiders,
  generateMockOrder,
  generateMockDelivery,
} from "../mocks/mock.data.js";
import userService from "../services/user.service.js";
import productService from "../services/product.service.js";
import riderService from "../services/rider.service.js";
import orderService from "../services/order.service.js";
import deliveryService from "../services/delivery.service.js";
import { USER_ROLES } from "../constants/index.js";

// --- Devuelve datos simulados SIN guardar en DB ---
export const getMockUsers = (req, res) => {
  const count = parseInt(req.query.count) || 10;
  const users = generateMockUsers(count);
  res.status(200).json(users);
};

export const getMockProducts = (req, res) => {
  const count = parseInt(req.query.count) || 20;
  const products = generateMockProducts(count);
  res.status(200).json(products);
};

export const getMockRiders = (req, res) => {
  const count = parseInt(req.query.count) || 5;
  const riders = generateMockRiders(count);
  res.status(200).json(riders);
};

// --- Inserta registros de prueba en MongoDB ---
export const seedUsers = async (req, res) => {
  try {
    const count = parseInt(req.body.count) || 10;
    const mockUsers = generateMockUsers(count);
    const created = [];
    for (const user of mockUsers) {
      const u = await userService.createUser(user);
      created.push(u);
    }
    res
      .status(201)
      .json({ message: `${created.length} users created`, users: created });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const seedProducts = async (req, res) => {
  try {
    const count = parseInt(req.body.count) || 20;
    const mockProducts = generateMockProducts(count);
    const created = [];
    for (const product of mockProducts) {
      const p = await productService.createProduct(product);
      created.push(p);
    }
    res
      .status(201)
      .json({
        message: `${created.length} products created`,
        products: created,
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const seedRiders = async (req, res) => {
  try {
    const count = parseInt(req.body.count) || 5;
    const mockRiders = generateMockRiders(count);
    const created = [];
    for (const rider of mockRiders) {
      const r = await riderService.createRider(rider);
      created.push(r);
    }
    res
      .status(201)
      .json({ message: `${created.length} riders created`, riders: created });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const seedOrders = async (req, res) => {
  try {
    const count = parseInt(req.body.count) || 5;
    const users = await userService.getAllUsers();
    const products = await productService.getAllProducts();

    if (users.length === 0 || products.length === 0) {
      return res.status(400).json({
        error:
          "Need at least 1 user and 1 product in DB. Run /api/mocks/seed/users and /api/mocks/seed/products first.",
      });
    }

    const created = [];
    for (let i = 0; i < count; i++) {
      const user = users[Math.floor(Math.random() * users.length)];
      const numProducts = Math.floor(Math.random() * 3) + 1;
      const orderProducts = [];
      for (let j = 0; j < numProducts; j++) {
        const product = products[Math.floor(Math.random() * products.length)];
        orderProducts.push({
          productId: product._id,
          quantity: Math.floor(Math.random() * 5) + 1,
          price: product.price,
        });
      }
      const order = await orderService.createOrder(
        user._id,
        orderProducts,
        user.address || "Default address",
      );
      created.push(order);
    }
    res
      .status(201)
      .json({ message: `${created.length} orders created`, orders: created });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const seedDeliveries = async (req, res) => {
  try {
    const count = parseInt(req.body.count) || 5;
    const orders = await orderService.getAllOrders();
    const riders = await riderService.getAvailableRiders();

    if (orders.length === 0 || riders.length === 0) {
      return res.status(400).json({
        error: "Need at least 1 order and 1 available rider in DB.",
      });
    }

    const created = [];
    for (let i = 0; i < Math.min(count, orders.length); i++) {
      const order = orders[i];
      const rider = riders[Math.floor(Math.random() * riders.length)];
      const delivery = await deliveryService.createDelivery(
        order._id,
        rider._id,
      );
      created.push(delivery);
    }
    res
      .status(201)
      .json({
        message: `${created.length} deliveries created`,
        deliveries: created,
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Seed completo
export const seedAll = async (req, res) => {
  try {
    await userService.getAllUsers(); // valida conexión
    const users = generateMockUsers(10);
    const products = generateMockProducts(20);
    const riders = generateMockRiders(5);

    const createdUsers = [];
    for (const u of users) createdUsers.push(await userService.createUser(u));

    const createdProducts = [];
    for (const p of products)
      createdProducts.push(await productService.createProduct(p));

    const createdRiders = [];
    for (const r of riders)
      createdRiders.push(await riderService.createRider(r));

    res.status(201).json({
      message: "Seed complete",
      users: createdUsers.length,
      products: createdProducts.length,
      riders: createdRiders.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
