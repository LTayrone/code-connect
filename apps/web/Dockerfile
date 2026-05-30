FROM node:20-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root files
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./

# Copy web app
COPY apps/web ./apps/web

# Copy other apps (needed for monorepo resolution)
COPY apps/api ./apps/api

# Install dependencies
RUN pnpm install --frozen-lockfile

EXPOSE 5173

CMD ["pnpm", "--filter", "web", "dev", "--host"]
