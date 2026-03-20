# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

# Security: Remove unnecessary packages
RUN apk del --purge curl

# Copy built assets
COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/src/logo.webp /usr/share/nginx/html/assets/logo.webp
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Security: Set proper permissions for nginx user
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chown -R nginx:nginx /var/cache/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    chown -R nginx:nginx /etc/nginx/conf.d && \
    chown -R nginx:nginx /run && \
    chmod -R 755 /usr/share/nginx/html

# Security: Run as non-root user (nginx user exists by default in nginx:alpine)
USER nginx

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
