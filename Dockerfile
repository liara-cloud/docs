# 1) Build
FROM docker-mirror.liara.ir/node:24-alpine AS builder

ARG MY_BASE_URL
ARG MY_API_KEY

ENV MY_BASE_URL=$MY_BASE_URL
ENV MY_API_KEY=$MY_API_KEY

WORKDIR /app

COPY package*.json /app/

# RUN npm i --registry=https://mirror-npm.runflare.com
RUN npm i 

COPY . /app/

RUN npm run build

# 2) Run
FROM docker-mirror.liara.ir/nginx:stable as base

WORKDIR /usr/share/nginx/html

COPY lib/* /usr/local/lib/liara/
COPY nginx.conf /etc/nginx/nginx.conf
COPY mime.types /etc/nginx/mime.types
COPY default_liara_nginx.conf /etc/nginx/conf.d/liara_nginx.conf
COPY index.html /usr/share/nginx/html/

RUN apt-get update && \
    apt-get install -y --no-install-recommends \
      curl \
      git \
      vim \
      nano \
      wget \
      tzdata \
    && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists

ENTRYPOINT [ "/usr/local/lib/liara/entrypoint.sh" ]

CMD ["nginx", "-g", "daemon off;"]

FROM base

EXPOSE 80
COPY liara_nginx.conf /etc/nginx/conf.d
COPY --from=builder /app/out /usr/share/nginx/html
