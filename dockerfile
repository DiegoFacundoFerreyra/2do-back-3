# ROL: Instrucciones para construir la imagen Docker de ShipNow API.

# Es el "manual de instrucciones" para crear una imagen Docker de tu aplicación. Le dice a Docker: "Usá Node.js, copiá mis archivos, instalá dependencias y ejecutá la app".
# Para que tu API pueda ejecutarse en cualquier servidor (AWS, DigitalOcean, etc.) de forma consistente, sin depender de la configuración local de cada máquina.


# 1. IMAGEN BASE: Usamos Node.js 18 en versión Alpine (más liviana)
FROM node:18-alpine

# 2. DIRECTORIO DE TRABAJO: Creamos /app dentro del contenedor
WORKDIR /app

# 3. COPIAR package.json y package-lock.json primero
# Esto permite cachear la instalación de dependencias
COPY package*.json ./

# 4. INSTALAR DEPENDENCIAS
# --only=production: Solo instala dependencias de producción (no devDependencies)
RUN npm ci --only=production

# 5. COPIAR el resto del código fuente
COPY src/ ./src/

# 6. CREAR carpetas necesarias (uploads y logs)
RUN mkdir -p uploads/users uploads/orders uploads/deliveries logs

# 7. EXPONER el puerto 3000 (el que usa la app)
EXPOSE 3000

# 8. COMANDO DE INICIO: Ejecutar la app en modo producción
CMD ["node", "src/server.js"]