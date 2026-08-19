// ROL: Tests funcionales para el endpoint de logger.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";

describe("Logger API", () => {
  describe("GET /api/logger/test", () => {
    it("debería generar logs de prueba en todos los niveles", async () => {
      const res = await request(app).get("/api/logger/test");

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("success", true);
      expect(res.body).to.have.property("message");
      expect(res.body.levels).to.be.an("array");
      expect(res.body.levels).to.include("debug");
      expect(res.body.levels).to.include("http");
      expect(res.body.levels).to.include("info");
      expect(res.body.levels).to.include("warning");
      expect(res.body.levels).to.include("error");
      expect(res.body.levels).to.include("fatal");
    });
  });
});
