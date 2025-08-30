# Copyright (c) 2025 Eventful India Marketing Services, India
# Multi-stage Docker build - Taxonomy Service
# Service: taxonomy (3201)

# Build stage
FROM node:20.11-alpine AS builder

LABEL maintainer="Eventzr Platform Team <platform@eventzr.com>"
LABEL service="taxonomy"
LABEL port="3201"
LABEL category="data"

WORKDIR /app

# Copy package files for dependency installation
COPY backend/package*.json ./
COPY backend/tsconfig*.json ./
COPY contracts/ ./contracts/

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY backend/src/ ./src/
COPY backend/prisma/ ./prisma/

# Generate Prisma client
RUN npx prisma generate

# Build application
RUN npm run build

# Production stage
FROM node:20.11-alpine AS production

# Security: Create non-root user
RUN addgroup -g 1001 -S taxonomy && \
    adduser -S taxonomy -u 1001

# Install security updates
RUN apk update && apk upgrade && apk add --no-cache \
    ca-certificates \
    tzdata \
    tini

# Set working directory
WORKDIR /app

# Copy built application from builder stage
COPY --from=builder --chown=taxonomy:taxonomy /app/dist/ ./dist/
COPY --from=builder --chown=taxonomy:taxonomy /app/node_modules/ ./node_modules/
COPY --from=builder --chown=taxonomy:taxonomy /app/package.json ./package.json

# Copy Prisma files
COPY --from=builder --chown=taxonomy:taxonomy /app/prisma/ ./prisma/

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3201/health', (res) => process.exit(res.statusCode === 200 ? 0 : 1))"

# Security: Switch to non-root user
USER taxonomy

# Environment configuration
ENV NODE_ENV=production
ENV PORT=3201
ENV SERVICE_NAME=taxonomy

# Expose port (registry: 3201)
EXPOSE 3201

# Use tini as entrypoint for proper signal handling
ENTRYPOINT ["/sbin/tini", "--"]

# Start application
CMD ["node", "dist/main.js"]
