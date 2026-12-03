# Etapa de compilación de la aplicación
FROM oven/bun:1.4.5-alpine AS build

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package.json bun.lock ./

# Instalar dependencias
RUN bun install --frozen-lockfile --production --ignore-scripts

# Copiar el resto del código
COPY . .

# Etapa final
FROM oven/bun:1.4.5-alpine

# Establecer directorio de trabajo
WORKDIR /app

# Asegurar que los binarios globales de Bun estén en el PATH
ENV BUN_INSTALL="/root/.bun"
ENV PATH="${BUN_INSTALL}/bin:${PATH}"

# Instalar dependencias del sistema (ffmpeg y nodejs para pm2) y PM2
RUN apk add --no-cache ffmpeg nodejs && bun add -g pm2

# Copiar archivos de la etapa de build
COPY --from=build /app /app

# Variable de entorno
ENV RUNNING_IN_DOCKER=true
ENV NODE_ENV=production

# Exponer puerto
EXPOSE 3000

RUN ls -R /app/src
# Ejecutar aplicación
CMD ["pm2-runtime", "start", "src/index.js", "--interpreter", "bun", "--cron", "0 3 * * *"]
