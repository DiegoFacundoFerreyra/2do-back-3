//Tests para los endpoints de usuarios.
// ROL: Tests funcionales para los endpoints de usuarios.

import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { connect, clearDatabase, closeDatabase } from "./setup.js";

// Conectar a la BD de testing antes de todos los tests
before(async () => await connect());

// Limpiar la BD después de cada test
afterEach(async () => await clearDatabase());

// Cerrar la BD después de todos los tests
after(async () => await closeDatabase());

describe("Users API", () => {
  describe("GET /api/users", () => {
    it("debería obtener todos los usuarios (array vacío al inicio)", async () => {
      const res = await request(app).get("/api/users");

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.be.an("array");
      expect(res.body.data).to.have.lengthOf(0);
    });

    it("debería obtener usuarios después de crear uno", async () => {
      // Crear un usuario primero
      await request(app).post("/api/users").send({
        name: "Juan Pérez",
        email: "juan@test.com",
        password: "123456",
      });

      const res = await request(app).get("/api/users");

      expect(res.status).to.equal(200);
      expect(res.body.data).to.have.lengthOf(1);
      expect(res.body.data[0]).to.have.property("name", "Juan Pérez");
    });
  });

  describe("POST /api/users", () => {
    it("debería crear un nuevo usuario exitosamente", async () => {
      const res = await request(app).post("/api/users").send({
        name: "María García",
        email: "maria@test.com",
        password: "password123",
      });

      expect(res.status).to.equal(201);
      expect(res.body).to.have.property("success", true);
      expect(res.body.data).to.have.property("name", "María García");
      expect(res.body.data).to.have.property("email", "maria@test.com");
      expect(res.body.data).to.have.property("_id");
    });

    it("debería fallar al crear un usuario con email duplicado", async () => {
      // Crear el primer usuario
      await request(app).post("/api/users").send({
        name: "Juan Pérez",
        email: "juan@test.com",
        password: "123456",
      });

      // Intentar crear otro con el mismo email
      const res = await request(app).post("/api/users").send({
        name: "Otro Juan",
        email: "juan@test.com",
        password: "654321",
      });

      expect(res.status).to.equal(409);
      expect(res.body).to.have.property("success", false);
      expect(res.body.error).to.have.property("code", "USER_ALREADY_EXISTS");
    });

    it("debería fallar al crear un usuario sin campos requeridos", async () => {
      const res = await request(app).post("/api/users").send({
        name: "Usuario Incompleto",
        // Falta email y password
      });

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property("success", false);
    });
  });

  describe("GET /api/users/:id", () => {
    it("debería obtener un usuario por ID", async () => {
      // Crear un usuario primero
      const createRes = await request(app).post("/api/users").send({
        name: "Carlos López",
        email: "carlos@test.com",
        password: "123456",
      });

      const userId = createRes.body.data._id;

      // Obtener el usuario por ID
      const res = await request(app).get(`/api/users/${userId}`);

      expect(res.status).to.equal(200);
      expect(res.body.data).to.have.property("name", "Carlos López");
    });

    it("debería fallar al obtener un usuario con ID inexistente", async () => {
      const res = await request(app).get("/api/users/60c72b2f9b1e8b001f8e4e1a");

      expect(res.status).to.equal(404);
      expect(res.body).to.have.property("success", false);
      expect(res.body.error).to.have.property("code", "USER_NOT_FOUND");
    });

    it("debería fallar al obtener un usuario con ID inválido", async () => {
      const res = await request(app).get("/api/users/ID-INVALIDO");

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property("success", false);
      expect(res.body.error).to.have.property("code", "INVALID_ID");
    });
  });
});
