// ROL: Tests funcionales para el manejo de errores.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { connect, clearDatabase, closeDatabase } from "./setup.js";

before(async () => await connect());
afterEach(async () => await clearDatabase());
after(async () => await closeDatabase());

describe("Error Handling", () => {
  describe("Rutas inexistentes", () => {
    it("debería retornar 404 para rutas inexistentes", async () => {
      const res = await request(app).get("/api/ruta-inexistente");

      expect(res.status).to.equal(404);
    });
  });

  describe("Formato de error consistente", () => {
    it("debería retornar estructura de error uniforme", async () => {
      const res = await request(app).get("/api/users/60c72b2f9b1e8b001f8e4e1a");

      expect(res.status).to.equal(404);
      expect(res.body).to.have.property("success", false);
      expect(res.body).to.have.property("error");
      expect(res.body.error).to.have.property("code");
      expect(res.body.error).to.have.property("message");
      expect(res.body.error).to.have.property("details");
    });
  });
});
