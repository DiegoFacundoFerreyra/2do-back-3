// ROL: Tests funcionales para endpoints de carga de documentos.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { connect, clearDatabase, closeDatabase } from "./setup.js";
import fs from "fs";
import path from "path";

before(async () => await connect());
afterEach(async () => await clearDatabase());
after(async () => await closeDatabase());

describe("Documents API", () => {
  let userId;
  let deliveryId;
  let testFilePath;

  // Crear archivo de prueba
  before(() => {
    testFilePath = path.join(__dirname, "test-document.pdf");
    fs.writeFileSync(testFilePath, "Contenido de prueba");
  });

  // Limpiar archivo de prueba
  after(() => {
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  describe("POST /api/documents/users/:id", () => {
    beforeEach(async () => {
      // Crear usuario de prueba
      const userRes = await request(app).post("/api/users").send({
        name: "Juan Pérez",
        email: "juan@test.com",
        password: "123456",
      });
      userId = userRes.body.data._id;
    });

    it("debería subir un documento de usuario exitosamente", async () => {
      const res = await request(app)
        .post(`/api/documents/users/${userId}`)
        .field("documentType", "ID_CARD")
        .attach("document", testFilePath);

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data.documents).to.have.lengthOf(1);
      expect(res.body.data.documents[0]).to.have.property(
        "documentType",
        "ID_CARD",
      );
    });

    it("debería fallar al subir documento sin archivo", async () => {
      const res = await request(app)
        .post(`/api/documents/users/${userId}`)
        .field("documentType", "ID_CARD");

      expect(res.status).to.equal(400);
      expect(res.body.error).to.have.property("code", "FILE_REQUIRED");
    });

    it("debería fallar con tipo de documento inválido", async () => {
      const res = await request(app)
        .post(`/api/documents/users/${userId}`)
        .field("documentType", "INVALID_TYPE")
        .attach("document", testFilePath);

      expect(res.status).to.equal(400);
      expect(res.body.error).to.have.property("code", "INVALID_DOCUMENT_TYPE");
    });

    it("debería fallar con usuario inexistente", async () => {
      const res = await request(app)
        .post("/api/documents/users/60c72b2f9b1e8b001f8e4e1a")
        .field("documentType", "ID_CARD")
        .attach("document", testFilePath);

      expect(res.status).to.equal(404);
      expect(res.body.error).to.have.property("code", "USER_NOT_FOUND");
    });
  });

  describe("GET /api/documents/users/:id", () => {
    it("debería obtener documentos de un usuario", async () => {
      // Crear usuario y subir documento
      const userRes = await request(app).post("/api/users").send({
        name: "María García",
        email: "maria@test.com",
        password: "123456",
      });

      await request(app)
        .post(`/api/documents/users/${userRes.body.data._id}`)
        .field("documentType", "PASSPORT")
        .attach("document", testFilePath);

      // Obtener documentos
      const res = await request(app).get(
        `/api/documents/users/${userRes.body.data._id}`,
      );

      expect(res.status).to.equal(200);
      expect(res.body.data).to.be.an("array");
      expect(res.body.data).to.have.lengthOf(1);
    });
  });
});
