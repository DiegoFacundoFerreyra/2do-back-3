// ROL: Tests funcionales para los endpoints de productos.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { connect, clearDatabase, closeDatabase } from "./setup.js";

before(async () => await connect());
afterEach(async () => await clearDatabase());
after(async () => await closeDatabase());

describe("Products API", () => {
  describe("GET /api/products", () => {
    it("debería obtener todos los productos", async () => {
      const res = await request(app).get("/api/products");

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.be.an("array");
    });
  });

  describe("POST /api/products", () => {
    it("debería crear un nuevo producto exitosamente", async () => {
      const res = await request(app).post("/api/products").send({
        name: "Laptop Gamer",
        description: "Laptop de alto rendimiento",
        price: 1500.0,
        stock: 10,
        category: "Electrónica",
      });

      expect(res.status).to.equal(201);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.have.property("name", "Laptop Gamer");
      expect(res.body.data).to.have.property("price", 1500.0);
      expect(res.body.data).to.have.property("stock", 10);
    });

    it("debería marcar el producto como OUT_OF_STOCK si el stock es 0", async () => {
      const res = await request(app).post("/api/products").send({
        name: "Producto Agotado",
        price: 100.0,
        stock: 0,
      });

      expect(res.status).to.equal(201);
      expect(res.body.data).to.have.property("status", "OUT_OF_STOCK");
    });
  });

  describe("GET /api/products/available", () => {
    it("debería obtener solo productos disponibles", async () => {
      // Crear productos con diferente stock
      await request(app)
        .post("/api/products")
        .send({ name: "Producto 1", price: 100, stock: 10 });

      await request(app)
        .post("/api/products")
        .send({ name: "Producto 2", price: 200, stock: 0 });

      const res = await request(app).get("/api/products/available");

      expect(res.status).to.equal(200);
      expect(res.body.data).to.have.lengthOf(1);
      expect(res.body.data[0]).to.have.property("name", "Producto 1");
    });
  });
});
