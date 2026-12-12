# syntax=docker/dockerfile:1

# ---- Dependencies (toutes, pour le build) ----
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---- Build ----
FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- Dépendances de prod uniquement ----
FROM node:22-alpine AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# ---- Runtime (non-root) ----
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Port 8090 — convention du projet (voir src/main.ts, PORT par défaut).
ENV PORT=8090
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
RUN mkdir -p uploads && chown -R node:node uploads
USER node
EXPOSE 8090
CMD ["node", "dist/main"]
