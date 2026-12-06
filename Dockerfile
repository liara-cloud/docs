# syntax=docker/dockerfile:1

# ---------- 1) Build ----------
FROM docker-mirror.liara.ir/node:24-alpine AS builder

ARG MY_BASE_URL
ARG MY_API_KEY
ENV MY_BASE_URL=$MY_BASE_URL \
    MY_API_KEY=$MY_API_KEY

WORKDIR /app

# Install deps first so this layer is cached until package files change
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


# ---------- 2) Run ----------
FROM docker-mirror.liara.ir/nginx:1.30.8-alpine-slim

# Platform scripts and nginx config
COPY lib/ /usr/local/lib/liara/
RUN chmod +x /usr/local/lib/liara/entrypoint.sh

COPY nginx.conf /etc/nginx/nginx.conf
COPY mime.types /etc/nginx/mime.types
COPY liara_nginx.conf /etc/nginx/conf.d/liara_nginx.conf

# Static site output (change /app/out to /app/dist or /app/build if not Next.js)
WORKDIR /usr/share/nginx/html
COPY --from=builder /app/out ./

EXPOSE 80

ENTRYPOINT ["/usr/local/lib/liara/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]