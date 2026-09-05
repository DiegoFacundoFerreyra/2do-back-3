# Changelog

Todos los cambios notables en el proyecto **ShipNow Backend** serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/) y el proyecto sigue un versionado semántico por módulos de entrega.

---

```markdown
## [Módulo 8 + Entrega Final] - 2026-08-30

### Agregado

- **Dockerfile multi-stage**: Imagen optimizada de ~150MB (antes ~500MB).
- **docker-compose.yml**: Orquestación de API + MongoDB con healthcheck.
- **Health Check**: Endpoint `/api/health` disponible en todos los entornos.
- **Paginación**: Todos los endpoints de listados soportan `page` y `limit`.
- **Validación de variables**: La app no arranca si falta `MONGODB_URI`.
- **Restricción de endpoints**: Swagger, mocks y logger solo en desarrollo.
- **Variables adicionales**: `JWT_SECRET` y `LOG_LEVEL` en `.env.example`.
- **Documentación completa**: README con Docker Compose, tecnologías y arquitectura.

### Cambiado

- Repositories: Agregados parámetros `page` y `limit` con `skip()`.
- Services: Aceptan parámetros de paginación.
- Controllers: Leen `page` y `limit` de query params.
- `app.js`: Condiciona endpoints internos según `NODE_ENV`.
- `env.config.js`: Valida variables críticas al inicio.

### Performance

- Endpoints de listados: Máximo 10 resultados por página (configurable).
- Consultas MongoDB: Optimizadas con `skip()` y `limit()`.
- Imagen Docker: Multi-stage reduce tamaño en 70%.
- Reducción de payload en respuestas grandes.

### Seguridad

- Variables sensibles fuera del código.
- `.env` ignorado en Git.
- Endpoints internos restringidos en producción.
- Límites en carga de archivos (5MB).

## [Módulo 7] - 2026-08-25

### Agregado

- Sistema de carga de archivos con **Multer** configurado centralizadamente (`src/config/multer.js`).
- Endpoints para subir documentos de usuarios (`POST /api/documents/users/:id`) y comprobantes de entregas (`POST /api/documents/deliveries/:id`).
- Endpoint para obtener los documentos asociados a un usuario (`GET /api/documents/users/:id`).
- Validación estricta de tipos de archivo (JPG, PNG, PDF, DOC, DOCX) y tamaño máximo (5MB).
- Constantes centralizadas para tipos de documentos (`DOCUMENT_TYPES`).
- Errores personalizados para carga de archivos (`FILE_REQUIRED`, `INVALID_FILE_TYPE`, `FILE_TOO_LARGE`, `INVALID_DOCUMENT_TYPE`).
- Almacenamiento exclusivo de **metadatos** en MongoDB (no se guarda el archivo binario en la BD).
- Logging de eventos relevantes de carga (éxito, tipo no permitido, entidad no encontrada).
- Documentación en Swagger para endpoints `multipart/form-data`.
- Tests funcionales específicos para carga de documentos y validación de errores de archivos.
- Carpeta `/uploads` organizada por tipo (`users/`, `orders/`, `deliveries/`) y agregada a `.gitignore`.

### Cambiado

- Modelo `User` actualizado para incluir un array de `documents`.
- Modelo `Delivery` actualizado para incluir el campo `receipt`.

---

## [Módulo 6] - 2026-08-15

### Agregado

- Suite de tests funcionales automatizados con **Mocha**, **Chai** y **Supertest**.
- Uso de **MongoDB Memory Server** para garantizar un entorno de testing aislado, limpio y repetible.
- Tests para endpoints de Users, Products, Orders, Mocks, Documents, Logger, Swagger y Error Handling.
- Estrategia de limpieza automática de la base de datos (`before`, `afterEach`, `after`) para evitar dependencia del estado previo.
- Validación de estructura de respuestas (status HTTP + formato de body) tanto en casos de éxito como de error.
- Scripts de ejecución en `package.json` (`npm test`, `npm run test:watch`).

### Cambiado

- Separación de responsabilidades: `app.js` ahora solo configura Express y exporta la app; `server.js` se encarga exclusivamente de levantar el servidor y conectar la BD.
- Actualización del `main` en `package.json` a `src/server.js`.

---

## [Módulo 5] - 2026-08-10

### Agregado

- Documentación completa e interactiva de la API con **Swagger UI** accesible en `/api/docs`.
- Configuración de Swagger separada de la lógica de rutas (`src/config/swagger.js` y `src/docs/apiDocs.js`).
- Endpoints organizados por _tags_: Users, Products, Orders, Riders, Deliveries, Documents, Mocks, Logger.
- Schemas reutilizables de OpenAPI para todas las entidades y respuestas.
- Respuestas de error documentadas y 100% consistentes con el manejo de errores del Módulo 3.
- Documentación específica del endpoint de prueba del logger, aclarando su naturaleza de herramienta de validación.

### Cambiado

- Actualización del README con sección dedicada a Swagger e instrucciones de uso.
- Inclusión de un link a la documentación en la respuesta del endpoint raíz (`/`).

---

## [Módulo 4] - 2026-08-05

### Agregado

- Sistema de logging profesional utilizando **Winston** y **winston-daily-rotate-file**.
- Endpoint de prueba (`GET /api/logger/test`) para verificar el funcionamiento de todos los niveles de log.
- Persistencia de logs en archivos con rotación diaria y compresión automática (carpeta `/logs`).
- Integración del logger en el middleware global de errores, servicios críticos y módulo de mocks.
- Configuración diferenciada de niveles de log para entornos de desarrollo (`debug` y superiores) y producción (`info` y superiores).

### Cambiado

- Reemplazo total de `console.log()` y `console.error()` sueltos por llamadas al logger centralizado.
- Carpeta `/logs` agregada a `.gitignore`.

---

## [Módulo 3] - 2026-08-01

### Agregado

- Capa centralizada de manejo de errores mediante un middleware global (`src/middlewares/errorHandler.js`).
- Clase base para errores personalizados (`AppError`) que incluye código HTTP y código de error interno.
- Diccionario de errores del dominio (`domainErrors.js` y `dictionary.js`) para mensajes consistentes.
- Validaciones robustas en el módulo de mocks (cantidades inválidas, datos insuficientes para relaciones).

### Cambiado

- Eliminación de bloques `try/catch` dispersos en los Controllers (la responsabilidad pasó al middleware global).
- Unificación del formato de respuesta JSON: éxitos como `{ success: true, data: ... }` y errores como `{ success: false, error: { code, message, details } }`.

---

## [Módulo 2] - 2026-07-25

### Agregado

- Módulo de mocking para generar datos simulados utilizando **@faker-js/faker**.
- Nuevos modelos de base de datos: `Rider`, `Order` y `Delivery`.
- Endpoints bajo `/api/mocks` para:
  - Obtener datos simulados en memoria (sin guardar en BD).
  - Insertar registros de prueba (seed) en MongoDB de forma controlada.
- Lógica de relaciones entre entidades: Pedido ↔ Usuario, Entrega ↔ Pedido ↔ Repartidor.

---

## [Módulo 1] - 2026-07-15

### Agregado

- Arquitectura profesional por capas: `Controllers`, `Services`, `Repositories`, `Models` y `Config`.
- Configuración de entorno validada al arranque con `dotenv` (`src/config/env.config.js`). La app falla de forma descriptiva si faltan variables críticas.
- Centralización de constantes del dominio (roles, estados de productos/pedidos, prioridades) usando `Object.freeze`.
- Endpoints CRUD completos y funcionales para las entidades `User` y `Product`.
- Archivo `.env.example` y configuración inicial de `.gitignore`.

### Cambiado

- Refactorización de una API monolítica inicial hacia un flujo de dependencias estricto: Controller → Service → Repository.
- El Controller dejó de importar Mongoose directamente.
```
