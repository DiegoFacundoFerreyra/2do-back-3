Claro. Te lo dejo **todo en un único bloque**, listo para copiar y pegar directamente en un archivo `README.md`. Completé las secciones que faltaban manteniendo un formato profesional y coherente para un backend de Node.js/Express/MongoDB.

# 🚚 ShipNow Backend

API profesional para la gestión logística de **ShipNow**, diseñada con una arquitectura escalable por capas, manejo centralizado de errores, sistema de logging avanzado, documentación interactiva, testing automatizado y capacidad de carga de archivos.

---

## 📋 Tabla de Contenidos

1. [Requisitos](#-requisitos)
2. [Instalación y Configuración](#-instalación-y-configuración)
3. [Ejecución](#-ejecución)
4. [Arquitectura del Proyecto](#-arquitectura-del-proyecto)
5. [Carga de Archivos y Documentos](#-carga-de-archivos-y-documentos)
6. [Testing Automatizado](#-testing-automatizado)
7. [Sistema de Logging](#-sistema-de-logging)
8. [Documentación de la API (Swagger)](#-documentación-de-la-api-swagger)
9. [Manejo Profesional de Errores](#-manejo-profesional-de-errores)
10. [Estructura de Carpetas](#-estructura-de-carpetas)

---

## ⚙️ Requisitos

Antes de comenzar, es necesario tener instaladas las siguientes herramientas:

- **Node.js** >= 18.x
- **MongoDB** corriendo localmente en el puerto `27017` o una URI de MongoDB Atlas.
- **Git** para clonar el repositorio.
- **npm** incluido con Node.js.

Para comprobar las versiones instaladas:

```bash
node -v
npm -v
git --version
```

---

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd shipnow-backend
```

### 2. Instalar las dependencias

Ejecutar:

```bash
npm install
```

Esto instalará todas las dependencias necesarias definidas en `package.json`.

### 3. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
PORT=8080

MONGO_URL=mongodb://localhost:27017/shipnow

NODE_ENV=development
```

Si se utiliza MongoDB Atlas, reemplazar `MONGO_URL` por la URI correspondiente:

```env
MONGO_URL=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/shipnow
```

> ⚠️ No subir el archivo `.env` al repositorio. Debe estar incluido en `.gitignore`.

---

## ▶️ Ejecución

### Modo desarrollo

Para iniciar el servidor utilizando el script de desarrollo:

```bash
npm run dev
```

Normalmente se utilizará **Nodemon** para reiniciar automáticamente el servidor cuando se detecten cambios.

### Modo producción

Para iniciar el servidor:

```bash
npm start
```

Una vez iniciado, la API estará disponible en:

```text
http://localhost:8080
```

---

## 🏗️ Arquitectura del Proyecto

El proyecto utiliza una arquitectura organizada por capas con el objetivo de mantener el código desacoplado, escalable y fácil de mantener.

La comunicación general de la aplicación sigue el siguiente flujo:

```text
Cliente
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
DAOs / Repositories
   │
   ▼
Models
   │
   ▼
MongoDB
```

### Routes

Las rutas son responsables de definir los endpoints disponibles de la API y derivar las solicitudes hacia los controladores correspondientes.

Ejemplo:

```text
GET /api/products
POST /api/products
GET /api/products/:pid
```

### Controllers

Los controladores reciben las solicitudes HTTP, validan los datos necesarios y coordinan la respuesta hacia el cliente.

Su responsabilidad principal es manejar la comunicación entre las rutas y la lógica de negocio.

### Services

La capa de servicios contiene la lógica de negocio de la aplicación.

Esto permite evitar que los controladores tengan demasiadas responsabilidades.

### DAOs / Repositories

La capa de acceso a datos se encarga de comunicarse con la base de datos.

De esta manera, la lógica de persistencia queda separada de la lógica de negocio.

### Models

Los modelos definen la estructura de los documentos almacenados en MongoDB utilizando Mongoose.

---

## 📁 Carga de Archivos y Documentos

ShipNow cuenta con capacidad para gestionar la carga de archivos y documentos.

La implementación permite recibir archivos enviados mediante formularios `multipart/form-data`.

Los archivos pueden ser utilizados, por ejemplo, para:

- Documentación de envíos.
- Comprobantes.
- Imágenes.
- Archivos relacionados con usuarios.
- Documentación logística.

### Formato de solicitud

Las solicitudes que incluyan archivos deben utilizar:

```text
multipart/form-data
```

Los archivos pueden ser almacenados dentro de la carpeta correspondiente del proyecto o mediante el sistema de almacenamiento configurado.

> ⚠️ Se recomienda evitar subir archivos sensibles o información privada al repositorio de GitHub.

---

## 🧪 Testing Automatizado

El proyecto incorpora testing automatizado para verificar el correcto funcionamiento de los principales componentes de la API.

Los tests permiten comprobar:

- Endpoints.
- Controllers.
- Services.
- Persistencia.
- Validaciones.
- Respuestas HTTP.
- Manejo de errores.

Para ejecutar los tests:

```bash
npm test
```

Si el proyecto cuenta con un modo de testing específico:

```bash
npm run test
```

Los resultados permiten detectar errores antes de realizar cambios o desplegar nuevas versiones.

---

## 📝 Sistema de Logging

ShipNow cuenta con un sistema de logging para registrar información relevante durante la ejecución de la aplicación.

El sistema permite diferenciar distintos niveles de información, por ejemplo:

```text
DEBUG
INFO
WARN
ERROR
```

### Ejemplos

Un mensaje informativo:

```text
INFO: Server running on port 8080
```

Un mensaje de advertencia:

```text
WARN: Request received without authentication
```

Un error:

```text
ERROR: Database connection failed
```

Los logs facilitan:

- Detectar errores.
- Analizar problemas.
- Supervisar el funcionamiento de la API.
- Realizar debugging.
- Investigar solicitudes y fallos.

Los archivos de logs deben mantenerse fuera del repositorio cuando contengan información sensible.

---

## 📚 Documentación de la API (Swagger)

La API cuenta con documentación interactiva mediante **Swagger / OpenAPI**.

Swagger permite visualizar y probar los endpoints disponibles sin necesidad de utilizar herramientas externas.

Una vez iniciado el servidor, la documentación puede encontrarse en:

```text
http://localhost:8080/api/docs
```

> La ruta exacta puede variar dependiendo de la configuración del proyecto.

Desde Swagger es posible consultar:

- Endpoints disponibles.
- Métodos HTTP.
- Parámetros.
- Body de las solicitudes.
- Respuestas.
- Códigos HTTP.
- Modelos utilizados por la API.

### Ejemplo

```text
GET    /api/products
GET    /api/products/:pid
POST   /api/products
PUT    /api/products/:pid
DELETE /api/products/:pid
```

Swagger facilita tanto el desarrollo como el consumo de la API por parte de otros desarrolladores.

---

## 🚨 Manejo Profesional de Errores

El proyecto utiliza un sistema centralizado de manejo de errores.

En lugar de controlar los errores individualmente en cada endpoint, la aplicación utiliza middleware para capturar y procesar las excepciones.

El flujo general es:

```text
Request
   │
   ▼
Route
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Error
   │
   ▼
Error Handler
   │
   ▼
HTTP Response
```

Las respuestas de error mantienen una estructura consistente.

Ejemplo:

```json
{
  "status": "error",
  "message": "Product not found"
}
```

### Códigos HTTP utilizados

Algunos de los códigos utilizados por la API son:

| Código | Significado                  |
| ------ | ---------------------------- |
| `200`  | Operación exitosa            |
| `201`  | Recurso creado correctamente |
| `400`  | Solicitud incorrecta         |
| `401`  | No autenticado               |
| `403`  | Acceso prohibido             |
| `404`  | Recurso no encontrado        |
| `500`  | Error interno del servidor   |

Este sistema permite mantener respuestas uniformes y facilita el debugging y mantenimiento de la aplicación.

---

## 📂 Estructura de Carpetas

La estructura del proyecto está organizada de la siguiente manera:

```text
shipnow-backend/
│
├── node_modules/
│
├── src/
│   │
│   ├── config/
│   │
│   ├── constants/
│   │
│   ├── controllers/
│   │
│   ├── docs/
│   │
│   ├── errors/
│   │
│   ├── middlewares/
│   │
│   ├── mocks/
│   │
│   ├── models/
│   │
│   ├── repositories/
│   │
│   ├── routes/
│   │
│   ├── services/
│   │
│   ├── test/
│   │
│   ├── .env.test
│   ├── app.js
│   ├── changelog.md
│   └── server.js
│
├── uploads/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
│
└── ...
```

### 📁 Descripción de las principales carpetas

| Carpeta / Archivo   | Descripción                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| `src/`              | Contiene el código fuente principal de la aplicación.                                              |
| `src/config/`       | Configuración de la aplicación y conexión con servicios externos, como MongoDB.                    |
| `src/constants/`    | Contiene constantes utilizadas en diferentes partes del proyecto.                                  |
| `src/controllers/`  | Contiene los controladores encargados de recibir las solicitudes HTTP y generar las respuestas.    |
| `src/docs/`         | Contiene la documentación de la API, incluyendo la configuración de Swagger/OpenAPI.               |
| `src/errors/`       | Contiene las clases y estructuras utilizadas para el manejo de errores personalizados.             |
| `src/middlewares/`  | Contiene middlewares utilizados para autenticación, validaciones, manejo de errores, logging, etc. |
| `src/mocks/`        | Contiene datos simulados utilizados principalmente durante el desarrollo y testing.                |
| `src/models/`       | Contiene los modelos de Mongoose utilizados para representar los documentos de MongoDB.            |
| `src/repositories/` | Contiene la capa de acceso a datos y comunicación con los modelos.                                 |
| `src/routes/`       | Define las rutas y endpoints disponibles en la API.                                                |
| `src/services/`     | Contiene la lógica de negocio de la aplicación.                                                    |
| `src/test/`         | Contiene los tests automatizados del proyecto.                                                     |
| `src/.env.test`     | Variables de entorno utilizadas durante la ejecución de los tests.                                 |
| `src/app.js`        | Configuración principal de Express y registro de middlewares y rutas.                              |
| `src/changelog.md`  | Registro de cambios y modificaciones realizadas en el proyecto.                                    |
| `src/server.js`     | Punto de entrada encargado de iniciar el servidor.                                                 |
| `uploads/`          | Directorio destinado al almacenamiento de archivos cargados mediante la API.                       |
| `.env`              | Variables de entorno privadas utilizadas por la aplicación.                                        |
| `.env.example`      | Ejemplo de las variables de entorno necesarias para configurar el proyecto.                        |
| `.gitignore`        | Archivos y carpetas que Git debe ignorar.                                                          |
| `package.json`      | Contiene la información del proyecto, scripts y dependencias.                                      |
| `package-lock.json` | Registra las versiones exactas de las dependencias instaladas.                                     |
| `README.md`         | Documentación principal del proyecto.                                                              |

## 🔌 Endpoints Principales

Entre los principales endpoints de la API se encuentran:

### Productos

```text
GET    /api/products
GET    /api/products/:pid
POST   /api/products
PUT    /api/products/:pid
DELETE /api/products/:pid
```

### Usuarios

```text
GET    /api/users
GET    /api/users/:uid
POST   /api/users
PUT    /api/users/:uid
DELETE /api/users/:uid
```

> Los endpoints disponibles pueden variar según la versión actual del proyecto.

---

## 🔐 Variables de Entorno

Las principales variables utilizadas por la aplicación son:

```env
PORT=8080
MONGO_URL=mongodb://localhost:27017/shipnow
NODE_ENV=development
```

En caso de agregar autenticación, servicios externos u otras funcionalidades, deberán incorporarse las variables correspondientes al archivo `.env`.

Ejemplo:

```env
JWT_SECRET=tu_clave_secreta
```

Nunca se deben publicar claves privadas, contraseñas, tokens o credenciales en GitHub.

---

## 🔒 .gitignore

Se recomienda incluir como mínimo:

```gitignore
node_modules/
.env
.env.*
logs/
uploads/
coverage/
.DS_Store
```

---

## 📦 Scripts disponibles

Los scripts principales del proyecto pueden ejecutarse mediante:

```bash
npm run dev
```

Para producción:

```bash
npm start
```

Para ejecutar los tests:

```bash
npm test
```

Para consultar todos los scripts disponibles:

```bash
npm run
```

---

## 🚀 Flujo de desarrollo

El flujo recomendado para trabajar con el proyecto es:

```text
1. Clonar repositorio
        ↓
2. Instalar dependencias
        ↓
3. Configurar .env
        ↓
4. Iniciar MongoDB
        ↓
5. Ejecutar servidor
        ↓
6. Probar endpoints
        ↓
7. Ejecutar tests
        ↓
8. Revisar logs
        ↓
9. Documentar cambios
        ↓
10. Realizar commit y push
```

---

## 🧰 Tecnologías utilizadas

El proyecto está desarrollado utilizando tecnologías orientadas a la construcción de APIs modernas y escalables.

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **Swagger / OpenAPI**
- **JavaScript**
- **Git**
- **NPM**
- **Testing automatizado**
- **Sistema de logging**

---

## 👨‍💻 Autor

**Diego F. Ferreyra**

Proyecto **ShipNow Backend**.

---

## 📄 Licencia

Este proyecto se encuentra destinado a fines educativos y/o de desarrollo.

La licencia puede modificarse según las necesidades del proyecto.

---

## 🐳 Docker y Producción (Módulo 8)

### Descripción

El proyecto está preparado para ejecutarse en contenedores Docker, facilitando el despliegue en cualquier servidor (AWS, DigitalOcean, etc.) de forma consistente.

### Variables de Entorno

El proyecto requiere las siguientes variables en `.env`:

```env
PORT=3000                              # Puerto del servidor
MONGODB_URI=mongodb://127.0.0.1:27017/shipnow  # URI de conexión a MongoDB
NODE_ENV=development                   # Entorno (development/production/test)
JWT_SECRET=your-secret-key             # Secreto para JWT (cambiar en producción)
LOG_LEVEL=info                         # Nivel de logs (debug, http, info, warning, error, fatal)
```
