//Esto es para el Módulo 2. Generamos datos falsos para probar sin tener clientes reales.
import { faker } from "@faker-js/faker"; //Traemos Faker, la librería que inventa nombres, emails, etc.
import {
  // Traemos las constantes para no inventar roles raros.
  USER_ROLES,
  PRODUCT_STATUS,
  ORDER_STATUS,
  ORDER_PRIORITY,
  DELIVERY_STATUS,
} from "../constants/index.js";

// Funciónes que crea UN usuario, producto o repartidor falso.
export const generateMockUser = (role = USER_ROLES.USER) => ({
  name: faker.person.fullName(), // Inventa un nombre
  email: faker.internet.email(), // Inventa un email
  password: faker.internet.password({ length: 10 }), // Inventa una contraseña
  role, // Usa el rol que le pasamos, o USER si no le pasamos nada
  address: faker.location.streetAddress(),
  phone: faker.phone.number(),
});

export const generateMockProduct = () => {
  const stock = faker.number.int({ min: 0, max: 100 });
  return {
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: faker.commerce.price({ min: 5, max: 500, dec: 2 }),
    stock,
    status: stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK,
    category: faker.commerce.department(),
  };
};

export const generateMockRider = () => ({
  name: faker.person.fullName(),
  email: faker.internet.email(),
  phone: faker.phone.number(),
  role: USER_ROLES.RIDER,
  vehicle: faker.vehicle.type(),
  licensePlate: faker.vehicle.vrm(),
  available: faker.datatype.boolean(),
});

export const generateMockOrder = (userId, products) => {
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  return {
    user: userId,
    products,
    total,
    status: faker.helpers.arrayElement(Object.values(ORDER_STATUS)),
    priority: faker.helpers.arrayElement(Object.values(ORDER_PRIORITY)),
    deliveryAddress: faker.location.streetAddress(),
  };
};

export const generateMockDelivery = (orderId, riderId) => ({
  order: orderId,
  rider: riderId,
  status: faker.helpers.arrayElement(Object.values(DELIVERY_STATUS)),
  estimatedTime: faker.date.future(),
});

// Generadores de listas de usuaruios, productos y repartidores falsos.
export const generateMockUsers = (count = 10) => {
  const users = [];
  for (let i = 0; i < count; i++) {
    const role = faker.helpers.arrayElement([
      USER_ROLES.USER,
      USER_ROLES.USER,
      USER_ROLES.USER,
      USER_ROLES.ADMIN,
    ]);
    users.push(generateMockUser(role));
  }
  return users; // Devolvemos el array lleno de usuarios falsos.
};

export const generateMockProducts = (count = 20) => {
  return Array.from({ length: count }, () => generateMockProduct());
};

export const generateMockRiders = (count = 5) => {
  return Array.from({ length: count }, () => generateMockRider());
};
