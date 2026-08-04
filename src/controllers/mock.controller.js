//Sirve para traer datos de prueba (mocks) y guardarlos en la base de datos. También sirve para generar datos simulados SIN guardar en DB.
import {
  generateMockUsers,
  generateMockProducts,
  generateMockRiders,
} from "../mocks/mock.data.js";
import userService from "../services/user.service.js";
import productService from "../services/product.service.js";
import riderService from "../services/rider.service.js";
import orderService from "../services/order.service.js";
import deliveryService from "../services/delivery.service.js";
import {
  InvalidMockQuantityError,
  MockGenerationError,
  InsufficientDataForMockError,
} from "../errors/domainErrors.js";
import logger from "../config/logger.js";

//Función auxiliar para validar cantidad (entre 1 y 100)
const validateCount = (count, fieldName) => {
  const num = parseInt(count);
  if (isNaN(num) || num < 1 || num > 100) {
    //Registrar la cantidad inválida
    logger.warning(`Cantidad inválida de mocks para ${fieldName}: ${count}`);
    throw new InvalidMockQuantityError(fieldName, count);
  }
  return num;
};

//Devuelve datos simulados SIN guardar en DB
export const getMockUsers = (req, res, next) => {
  const count = validateCount(req.query.count || 10, "users");
  const users = generateMockUsers(count);
  //Registrar que se generaron mocks
  logger.info(`Generados ${count} usuarios mock (sin guardar en DB)`);
  res.status(200).json({ success: true, data: users });
};

export const getMockProducts = (req, res, next) => {
  const count = validateCount(req.query.count || 20, "products");
  const products = generateMockProducts(count);
  res.status(200).json({ success: true, data: products });
};

export const getMockRiders = (req, res, next) => {
  const count = validateCount(req.query.count || 5, "riders");
  const riders = generateMockRiders(count);
  res.status(200).json({ success: true, data: riders });
};

//Inserta registros de prueba en MongoDB
export const seedUsers = async (req, res, next) => {
  try {
    const count = validateCount(req.body.count || 10, "users");
    const mockUsers = generateMockUsers(count);
    const created = [];
    for (const user of mockUsers) {
      const u = await userService.createUser(user);
      created.push(u);
    }
    //Registrar la carga exitosa
    logger.info(`Cargados ${created.length} usuarios mock en la base de datos`);
    res.status(201).json({
      success: true,
      message: `${created.length} users created`,
      data: created,
    });
  } catch (error) {
    // Si es un error de validación, lo dejamos subir al middleware
    if (error instanceof InvalidMockQuantityError) throw error;
    //Registrar el error de generación
    logger.error(`Error al cargar usuarios mock: ${error.message}`);
    // Si es otro error, lo convertimos a MockGenerationError
    throw new MockGenerationError(error.message);
  }
};

export const seedProducts = async (req, res, next) => {
  try {
    const count = validateCount(req.body.count || 20, "products");
    const mockProducts = generateMockProducts(count);
    const created = [];
    for (const product of mockProducts) {
      const p = await productService.createProduct(product);
      created.push(p);
    }
    res.status(201).json({
      success: true,
      message: `${created.length} products created`,
      data: created,
    });
  } catch (error) {
    if (error instanceof InvalidMockQuantityError) throw error;
    throw new MockGenerationError(error.message);
  }
};

export const seedRiders = async (req, res, next) => {
  try {
    const count = validateCount(req.body.count || 5, "riders");
    const mockRiders = generateMockRiders(count);
    const created = [];
    for (const rider of mockRiders) {
      const r = await riderService.createRider(rider);
      created.push(r);
    }
    res.status(201).json({
      success: true,
      message: `${created.length} riders created`,
      data: created,
    });
  } catch (error) {
    if (error instanceof InvalidMockQuantityError) throw error;
    throw new MockGenerationError(error.message);
  }
};

export const seedOrders = async (req, res, next) => {
  try {
    const count = validateCount(req.body.count || 5, "orders");
    const users = await userService.getAllUsers();
    const products = await productService.getAllProducts();

    if (users.length === 0 || products.length === 0) {
      //Registrar datos insuficientes
      logger.warning("Datos insuficientes para generar pedidos mock");
      throw new InsufficientDataForMockError(
        "Need at least 1 user and 1 product in DB",
      );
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
    res.status(201).json({
      success: true,
      message: `${created.length} orders created`,
      data: created,
    });
  } catch (error) {
    if (
      error instanceof InvalidMockQuantityError ||
      error instanceof InsufficientDataForMockError
    )
      throw error;
    throw new MockGenerationError(error.message);
  }
};

export const seedDeliveries = async (req, res, next) => {
  try {
    const count = validateCount(req.body.count || 5, "deliveries");
    const orders = await orderService.getAllOrders();
    const riders = await riderService.getAvailableRiders();

    if (orders.length === 0 || riders.length === 0) {
      throw new InsufficientDataForMockError(
        "Need at least 1 order and 1 available rider in DB",
      );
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
    res.status(201).json({
      success: true,
      message: `${created.length} deliveries created`,
      data: created,
    });
  } catch (error) {
    if (
      error instanceof InvalidMockQuantityError ||
      error instanceof InsufficientDataForMockError
    )
      throw error;
    throw new MockGenerationError(error.message);
  }
};

export const seedAll = async (req, res, next) => {
  try {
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
      success: true,
      message: "Seed complete",
      data: {
        users: createdUsers.length,
        products: createdProducts.length,
        riders: createdRiders.length,
      },
    });
  } catch (error) {
    throw new MockGenerationError(error.message);
  }
};
