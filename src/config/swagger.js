// ROL: Configuración general de Swagger (la "portada" de la documentación).
//¿Qué es? Es la configuración general de Swagger: nombre de la API, versión, servidor, etc.

// 1. IMPORT: Traemos swagger-jsdoc para generar la documentación
import swaggerJsdoc from "swagger-jsdoc";

// 2. IMPORT: Traemos las definiciones de endpoints (las creamos en el paso siguiente)
import { apiDocs } from "../docs/apiDocs.js";

// 3. CONFIGURACIÓN GENERAL de Swagger
const swaggerOptions = {
  definition: {
    openapi: "3.0.0", // Versión de OpenAPI que usamos
    info: {
      title: "ShipNow API", // Nombre de la API
      version: "1.0.0", // Versión actual
      description: `
        API profesional de ShipNow para gestión de usuarios, productos, pedidos, 
        repartidores y entregas. 
        
        Construida con arquitectura por capas (Controller → Service → Repository),
        manejo centralizado de errores, sistema de logging con Winston y módulo 
        de mocking para datos de prueba.
      `,
      contact: {
        name: "Diego Ferreyra",
        email: "diego@shipnow.com",
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT",
      },
    },
    servers: [
      {
        url: "http://localhost:3000", // Servidor local
        description: "Servidor de desarrollo local",
      },
    ],
    tags: [
      { name: "Users", description: "Gestión de usuarios del sistema" },
      { name: "Products", description: "Gestión de productos" },
      { name: "Orders", description: "Gestión de pedidos" },
      { name: "Riders", description: "Gestión de repartidores" },
      { name: "Deliveries", description: "Gestión de entregas" },
      { name: "Mocks", description: "Generación de datos de prueba (testing)" },
      { name: "Documents", description: "Carga y gestión de documentos" },
      {
        name: "Logger",
        description: "Herramienta de validación del sistema de logs",
      },
    ],
    // Componentes reutilizables (schemas y respuestas de error)
    components: {
      schemas: apiDocs.schemas,
      responses: apiDocs.responses,
    },
    // Definición de todos los endpoints (paths)
    paths: apiDocs.paths,
  },
  apis: [], // No usamos JSDoc en archivos, todo está en apiDocs.js
};

// 4. GENERAR el spec de Swagger
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// 5. EXPORTAR para usarlo en app.js
export default swaggerSpec;
