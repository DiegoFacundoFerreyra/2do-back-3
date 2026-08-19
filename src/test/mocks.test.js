// ROL: Tests funcionales para los endpoints de mocks.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { connect, clearDatabase, closeDatabase } from "./setup.js";

before(async () => await connect());
afterEach(async () => await clearDatabase());
after(async () => await closeDatabase());

describe("Mocks API", () => {
  describe("GET /api/mocks/users", () => {
    it("debería generar usuarios mock sin guardar en BD", async () => {
      const res = await request(app).get("/api/mocks/users?count=5");

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.be.an("array");
      expect(res.body.data).to.have.lengthOf(5);
      expect(res.body.data[0]).to.have.property("name");
      expect(res.body.data[0]).to.have.property("email");
    });

    it("debería fallar con cantidad inválida (negativa)", async () => {
      const res = await request(app).get("/api/mocks/users?count=-5");

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property("success", false);
      expect(res.body.error).to.have.property("code", "INVALID_MOCK_QUANTITY");
    });

    it("debería fallar con cantidad inválida (texto)", async () => {
      const res = await request(app).get("/api/mocks/users?count=abc");

      expect(res.status).to.equal(400);
      expect(res.body.error).to.have.property("code", "INVALID_MOCK_QUANTITY");
    });

    it("debería fallar con cantidad mayor a 100", async () => {
      const res = await request(app).get("/api/mocks/users?count=150");

      expect(res.status).to.equal(400);
      expect(res.body.error).to.have.property("code", "INVALID_MOCK_QUANTITY");
    });
  });

  describe("POST /api/mocks/seed/users", () => {
    it("debería insertar usuarios mock en la BD", async () => {
      const res = await request(app)
        .post("/api/mocks/seed/users")
        .send({ count: 3 });

      expect(res.status).to.equal(201);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.have.lengthOf(3);

      // Verificar que se guardaron en la BD
      const dbRes = await request(app).get("/api/users");
      expect(dbRes.body.data).to.have.lengthOf(3);
    });
  });

  describe("POST /api/mocks/seed/all", () => {
    it("debería generar seed completo", async () => {
      const res = await request(app).post("/api/mocks/seed/all");

      expect(res.status).to.equal(201);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.have.property("users", 10);
      expect(res.body.data).to.have.property("products", 20);
      expect(res.body.data).to.have.property("riders", 5);
    });
  });
});
