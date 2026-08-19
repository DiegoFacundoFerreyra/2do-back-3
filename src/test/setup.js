//  Configuración global para todos los tests. Conecta a la base de datos de testing y la limpia antes/después de cada test.
// ROL: Configuración global para los tests. Conecta a la BD de testing y la limpia.

import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

// Conectar a la base de datos de testing ANTES de todos los tests
export const connect = async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
};

// Limpiar la base de datos DESPUÉS de cada test
export const clearDatabase = async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
};

// Desconectar y cerrar el servidor de memoria DESPUÉS de todos los tests
export const closeDatabase = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongoServer.stop();
};
