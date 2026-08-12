# frontend/Dockerfile
FROM node:22-alpine AS builder

WORKDIR /app

# ARG REACT_APP_API_URL
# ARG REACT_APP_WEBSOCKET_URL

# ENV REACT_APP_API_URL=$REACT_APP_API_URL
# ENV REACT_APP_WEBSOCKET_URL=$REACT_APP_WEBSOCKET_URL

ARG VITE_API_URL
ARG VITE_WEBSOCKET_URL

ENV VITE_API_URL=$VITE_API_URL
ENV VITE_WEBSOCKET_URL=$VITE_WEBSOCKET_URL

COPY package*.json ./

RUN npm ci && npm cache clean --force

COPY . .

RUN npm run build


FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

RUN rm -rf /etc/nginx/conf.d/default.conf
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ { \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
    } \
    gzip on; \
    gzip_vary on; \
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript; \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

 HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]