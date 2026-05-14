FROM node:20-slim AS frontend-build

RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json* ./
RUN if [ -f package-lock.json ]; then \
      npm ci --no-audit --no-fund || \
      (echo "lockfile out of sync — regenerating" && rm -f package-lock.json && npm install --no-audit --no-fund); \
    else \
      npm install --no-audit --no-fund; \
    fi

COPY frontend/ ./
RUN npm run build

# --- Backend ---
FROM node:20-slim AS production

RUN apt-get update && apt-get install -y --no-install-recommends dumb-init openssl ca-certificates curl && rm -rf /var/lib/apt/lists/*

RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser

WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json* ./
RUN if [ -f package-lock.json ]; then \
      npm ci --no-audit --no-fund || \
      (echo "lockfile out of sync — regenerating" && rm -f package-lock.json && npm install --no-audit --no-fund); \
    else \
      npm install --no-audit --no-fund; \
    fi

COPY backend/ ./
RUN npx prisma generate

COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

RUN chown -R appuser:appgroup /app
USER appuser

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -f http://localhost:3001/api/health || exit 1

CMD ["sh", "-c", "npx prisma db push --accept-data-loss 2>/dev/null || (npx prisma migrate dev --name init --create-only && npx prisma db push --accept-data-loss) && dumb-init node server.js"]