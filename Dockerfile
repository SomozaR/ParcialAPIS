# Imagen base de Node
FROM node:20-alpine

WORKDIR /app

# Instalar dependencias (se cachea si package.json no cambia)
COPY package*.json ./
RUN npm install

# Copiar el resto del codigo y compilar
COPY . .
RUN npm run build

EXPOSE 3000

# Por defecto arranca la API ya compilada
CMD ["npm", "run", "start:prod"]
