// ROL: Tests funcionales para los endpoints de pedidos.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { connect, clearDatabase, closeDatabase } from "./setup.js";

before(async () => await connect());
afterEach(async () => await clearDatabase());
after(async () => await closeDatabase());

describe("Orders API", () => {
  let userId;
  let productId;

  // Crear usuario y producto antes de cada test de pedidos
  beforeEach(async () => {
    const userRes = await request(app).post("/api/users").send({
      name: "Juan Pérez",
      email: "juan@test.com",
      password: "123456",
    });
    userId = userRes.body.data._id;

    const productRes = await request(app).post("/api/products").send({
      name: "Laptop",
      price: 1000,
      stock: 10,
    });
    productId = productRes.body.data._id;
  });

  describe("POST /api/orders", () => {
    it("debería crear un pedido exitosamente", async () => {
      const res = await request(app)
        .post("/api/orders")
        .send({
          userId,
          products: [{ productId, quantity: 2 }],
          deliveryAddress: "Av. Siempre Viva 123",
        });

      expect(res.status).to.equal(201);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.have.property("total", 2000);
      expect(res.body.data).to.have.property("status", "PENDING");
    });

    it("debería fallar al crear un pedido con stock insuficiente", async () => {
      const res = await request(app)
        .post("/api/orders")
        .send({
          userId,
          products: [{ productId, quantity: 999 }],
          deliveryAddress: "Av. Siempre Viva 123",
        });

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property("success", false);
      expect(res.body.error).to.have.property("code", "INSUFFICIENT_STOCK");
    });

    it("debería fallar al crear un pedido sin userId", async () => {
      const res = await request(app)
        .post("/api/orders")
        .send({
          products: [{ productId, quantity: 1 }],
          deliveryAddress: "Av. Siempre Viva 123",
        });

      expect(res.status).to.equal(400);
    });
  });

  describe("GET /api/orders/:id", () => {
    it("debería obtener un pedido por ID", async () => {
      // Crear un pedido primero
      const createRes = await request(app)
        .post("/api/orders")
        .send({
          userId,
          products: [{ productId, quantity: 1 }],
          deliveryAddress: "Av. Siempre Viva 123",
        });

      const orderId = createRes.body.data._id;

      // Obtener el pedido
      const res = await request(app).get(`/api/orders/${orderId}`);

      expect(res.status).to.equal(200);
      expect(res.body.data).to.have.property("_id", orderId);
    });

    it("debería fallar al obtener un pedido inexistente", async () => {
      const res = await request(app).get(
        "/api/orders/60c72b2f9b1e8b001f8e4e1a",
      );

      expect(res.status).to.equal(404);
      expect(res.body.error).to.have.property("code", "ORDER_NOT_FOUND");
    });
  });

  describe("PUT /api/orders/:id/status", () => {
    it("debería actualizar el estado de un pedido", async () => {
      // Crear un pedido
      const createRes = await request(app)
        .post("/api/orders")
        .send({
          userId,
          products: [{ productId, quantity: 1 }],
          deliveryAddress: "Av. Siempre Viva 123",
        });

      const orderId = createRes.body.data._id;

      // Actualizar estado
      const res = await request(app)
        .put(`/api/orders/${orderId}/status`)
        .send({ status: "CONFIRMED" });

      expect(res.status).to.equal(200);
      expect(res.body.data).to.have.property("status", "CONFIRMED");
    });
  });
});
