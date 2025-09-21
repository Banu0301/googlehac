# Install dependencies and build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml* package-lock.json* yarn.lock* ./
# Prefer pnpm if lockfile exists
RUN if [ -f pnpm-lock.yaml ]; then npm i -g pnpm@8 && pnpm install --frozen-lockfile; \
    elif [ -f yarn.lock ]; then corepack enable && yarn install --frozen-lockfile; \
    elif [ -f package-lock.json ]; then npm ci; \
    else npm install; fi
COPY . .
RUN npm run build || pnpm run build || yarn build

# Run with minimal image
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Next.js standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
# Cloud Run provides $PORT; Next respects it
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
