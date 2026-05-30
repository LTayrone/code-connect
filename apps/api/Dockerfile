FROM node:20-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root files
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./

# Copy api app
COPY apps/api ./apps/api

# Copy other apps (needed for monorepo resolution)
COPY apps/web ./apps/web

# Install dependencies
RUN pnpm install --frozen-lockfile

EXPOSE 3000

CMD ["pnpm", "--filter", "api", "start:dev"]
