# ==============================================================================
# ARCHIVO: Dockerfile (multi-stage optimizado)
# ROL: Construir imagen Docker liviana y eficiente para ShipNow API.
# ==============================================================================

# ===================== ETAPA 1: BUILD =====================
# Instalamos dependencias en una imagen completa
FROM node:18-alpine AS builder

WORKDIR /app

# Copiamos package.json primero para aprovechar caché de Docker
COPY package*.json ./

# Instalamos TODAS las dependencias (incluyendo devDependencies para tests)
RUN npm ci

# Copiamos el código fuente
COPY src/ ./src/
COPY tests/ ./tests/

# ===================== ETAPA 2: PRODUCCIÓN =====================
# Creamos una imagen final liviana solo con lo necesario
FROM node:18-alpine AS production

WORKDIR /app

# Copiamos solo los archivos de dependencias
COPY package*.json ./

# Instalamos SOLO dependencias de producción (más liviano y seguro)
RUN npm ci --only=production && npm cache clean --force

# Copiamos el código fuente desde la etapa builder
COPY --from=builder /app/src ./src

# Creamos carpetas necesarias para uploads y logs (vacías)
RUN mkdir -p uploads/users uploads/orders uploads/deliveries logs

# Expone el puerto 3000
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["node", "src/server.js"]