# Stage 1: Build static assets with Vite
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_N8N_WEBHOOK_URL=""
ENV VITE_N8N_WEBHOOK_URL=${VITE_N8N_WEBHOOK_URL}

RUN npm run build

# Stage 2: Serve static files + videos with lightweight Nginx
FROM nginx:1.27-alpine

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

# Inject runtime environment variables (Easypanel Entorno) into /env-config.js on container start
RUN printf '#!/bin/sh\nset -e\nURL="${VITE_N8N_WEBHOOK_URL:-}"\nprintf "window.__APP_CONFIG__ = { VITE_N8N_WEBHOOK_URL: \\"%s\\" };\\n" "$URL" > /usr/share/nginx/html/env-config.js\n' \
    > /docker-entrypoint.d/40-env-config.sh && \
    chmod +x /docker-entrypoint.d/40-env-config.sh

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
