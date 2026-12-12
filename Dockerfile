# Stage 1: Build static assets with Vite
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Pass n8n webhook URL at build time (set in Easypanel Build Args / Env)
ARG VITE_N8N_WEBHOOK_URL=""
ENV VITE_N8N_WEBHOOK_URL=${VITE_N8N_WEBHOOK_URL}

RUN npm run build

# Stage 2: Serve static files + videos with lightweight Nginx
FROM nginx:1.27-alpine

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
