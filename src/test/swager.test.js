// ROL: Tests funcionales para el endpoint de Swagger.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";

describe("Swagger API", () => {
  describe("GET /api/docs", () => {
    it("debería acceder a la documentación de Swagger", async () => {
      const res = await request(app).get("/api/docs/");

      expect(res.status).to.equal(200);
      expect(res.text).to.include("swagger");
    });
  });

  describe("GET /api/docs/swagger.json", () => {
    it("debería obtener el spec de Swagger en JSON", async () => {
      const res = await request(app).get("/api/docs/swagger.json");

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("openapi", "3.0.0");
      expect(res.body).to.have.property("info");
      expect(res.body.info).to.have.property("title", "ShipNow API");
      expect(res.body).to.have.property("paths");
      expect(res.body.paths).to.have.property("/api/users");
      expect(res.body.paths).to.have.property("/api/products");
      expect(res.body.paths).to.have.property("/api/orders");
    });
  });
});
