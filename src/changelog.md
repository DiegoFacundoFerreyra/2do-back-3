<!-- ¿Qué es?
Es el "Diario de Cambios" del proyecto. Es un archivo de texto donde se anota, en orden cronológico, todo lo que se agregó, modificó o arregló en cada versión o etapa del desarrollo.
¿Para qué sirve?
Para vos (y tu profesor): Sirve para ver la evolución del proyecto. En lugar de tener que revisar el historial de Git, abres este archivo y ves: "Ah, en el Módulo 1 hice la arquitectura, en el Módulo 2 agregué los mocks...".
Para el mundo real: En las empresas, cuando se lanza una nueva versión de una app (ej: WhatsApp v2.24), el CHANGELOG es la lista que dice "Nuevas funciones", "Corrección de errores", etc.
Para el equipo: Si entra un programador nuevo, lee el Changelog y entiende qué se hizo recientemente sin tener que leer todo el código. -->

## PASO 5: Actualizar `CHANGELOG.md`

Agregá esta entrada al inicio de tu `CHANGELOG.md` (después del título):

```markdown
## [Módulo 5] - 2026-08-10

### Agregado

- Documentación completa de la API con Swagger UI accesible en `/api/docs`.
- Configuración de Swagger separada de la lógica de rutas (`src/config/swagger.js`).
- Definición de endpoints organizados por tags: Users, Products, Orders, Riders, Deliveries, Mocks, Logger.
- Schemas reutilizables para todas las entidades (User, Product, Order, Rider, Delivery, etc.).
- Respuestas de error documentadas y consistentes con el manejo de errores del Módulo 3.
- Documentación del endpoint de prueba del logger con aclaración de que es herramienta de validación.
- Link a la documentación en la respuesta del endpoint raíz (`/`).

### Cambiado

- Actualización del README con sección de Swagger y instrucciones de uso.

# Changelog

Todos los cambios notables en el proyecto ShipNow Backend serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/).

---

## [Módulo 4] - 2026-08-05

### Agregado

- Sistema de logging profesional utilizando `winston` y `winston-daily-rotate-file`.
- Endpoint de prueba para verificar los niveles de log (`GET /api/logger/test`).
- Persistencia de logs en archivos con rotación diaria (carpeta `/logs`).
- Integración del logger en el middleware global de errores, servicios y módulo de mocks.
- Configuración diferenciada para entornos de desarrollo y producción.

### Cambiado

- Reemplazo de `console.log()` y `console.error()` sueltos por el logger centralizado.

---

## [Módulo 3] - 2026-08-01

### Agregado

- Capa centralizada de manejo de errores mediante un middleware global (`errorHandler`).
- Clase base para errores personalizados (`AppError`).
- Diccionario de errores del dominio (`domainErrors.js` y `dictionary.js`).
- Validaciones de datos en el módulo de mocks (cantidades inválidas, datos insuficientes).

### Cambiado

- Eliminación de bloques `try/catch` en los Controllers (ahora delegados al middleware).
- Unificación del formato de respuesta JSON para éxitos (`{ success: true, data: ... }`) y errores.

---

## [Módulo 2] - 2026-07-25

### Agregado

- Módulo de mocking para generar datos simulados utilizando `@faker-js/faker`.
- Nuevos modelos de base de datos: `Rider`, `Order` y `Delivery`.
- Endpoints bajo `/api/mocks` para obtener datos en memoria y para insertar registros de prueba (seed) en MongoDB.
- Relaciones entre entidades (Pedido ↔ Usuario, Entrega ↔ Pedido ↔ Repartidor).

---

## [Módulo 1] - 2026-07-15

### Agregado

- Arquitectura profesional por capas: Controllers, Services, Repositories, Models y Config.
- Configuración de entorno validada al arranque con `dotenv` (`env.config.js`).
- Centralización de constantes del dominio (roles, estados, prioridades) usando `Object.freeze`.
- Endpoints CRUD completos para Usuarios y Productos.
- Archivo `.env.example` y configuración de `.gitignore`.
```
