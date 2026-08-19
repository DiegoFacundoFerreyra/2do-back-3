## Testing

### Herramientas utilizadas

El proyecto utiliza las siguientes herramientas para testing automatizado:

- **Mocha**: Framework de testing que organiza y ejecuta los tests.
- **Chai**: Librería de assertions para validar resultados (`expect`, `should`, `assert`).
- **Supertest**: Librería para hacer peticiones HTTP a la app sin levantar el servidor.
- **MongoDB Memory Server**: Base de datos en memoria que se crea y destruye automáticamente para cada test.

### Cómo ejecutar los tests

#### Ejecutar todos los tests:

````bash
npm test

# ShipNow Backend

API de ShipNow con arquitectura por capas (Controller → Service → Repository), manejo profesional de errores, módulo de mocking y sistema de logging con Winston.

## Requisitos

- Node.js >= 18
- MongoDB corriendo localmente (puerto 27017)

## Instalación

```bash
npm install
````

## Sistema de Logging

### Herramienta utilizada

Se utiliza **Winston** como logger centralizado, con **winston-daily-rotate-file** para la rotación automática de archivos.

### Niveles de log disponibles

El sistema cuenta con 6 niveles de importancia (de menor a mayor):

| Nivel     | Cuándo se usa                                             | Ejemplo                                       |
| --------- | --------------------------------------------------------- | --------------------------------------------- |
| `debug`   | Información detallada para debugging (solo en desarrollo) | "Consulta a BD ejecutada en 45ms"             |
| `http`    | Registro de peticiones HTTP recibidas                     | "GET /api/users - 200 OK"                     |
| `info`    | Información general de operaciones exitosas               | "Servidor iniciado", "Usuario creado"         |
| `warning` | Advertencias y errores de negocio esperados               | "Usuario no encontrado", "Stock insuficiente" |
| `error`   | Errores inesperados del servidor                          | "Error de conexión a BD", "Error 500"         |
| `fatal`   | Fallas críticas que impiden el funcionamiento             | "No se puede conectar a MongoDB"              |

### Cómo usar el logger en tu código

#### 1. Importar el logger

```javascript
import logger from "../config/logger.js";
```

## Documentación de la API (Swagger)

### Acceso a la documentación

La API cuenta con documentación interactiva generada con **Swagger UI**.

**URL de acceso:** `http://localhost:3000/api/docs`

### ¿Qué es Swagger?

Swagger es una herramienta que genera documentación interactiva de tu API. Desde la interfaz web podés:

- Ver todos los endpoints disponibles organizados por módulos
- Leer la descripción de cada endpoint, sus parámetros y respuestas
- **Probar los endpoints directamente** desde el navegador (sin necesidad de Postman)
- Ver los schemas (estructuras de datos) reutilizables
- Consultar los posibles errores y sus códigos

### Cómo usar Swagger UI

#### Paso 1: Levantar el servidor

```bash
npm run dev
```
