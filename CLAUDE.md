# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Code Connect** is a pnpm monorepo with two apps:
- `apps/web` — React 19 + TypeScript + Vite frontend
- `apps/api` — NestJS 11 backend (runs on port 3000 by default, configurable via `PORT` env var)

## Commands

All commands are run from the **monorepo root** using pnpm.

### Development
```bash
pnpm dev                  # Run both web and api in parallel (watch mode)
pnpm web:dev              # Web only (Vite HMR)
pnpm api:dev              # API only (NestJS watch mode)
```

### Build
```bash
pnpm web:build            # Build web for production
pnpm api:build            # Compile NestJS with nest build
```

### Lint & Format
```bash
pnpm web:lint             # ESLint on web (with auto-fix)
pnpm api:lint             # ESLint + Prettier on api (with auto-fix)
# Format api source only:
pnpm --filter api format
```

### Testing (API only)
```bash
pnpm api:test             # Unit tests (Jest)
pnpm --filter api test:watch      # Unit tests in watch mode
pnpm --filter api test:e2e        # End-to-end tests
pnpm --filter api test:cov        # Coverage report
# Run a single test file:
pnpm --filter api test -- --testPathPattern=app.controller
```

## Architecture

### Monorepo Layout
```
code-connect/
├── package.json          # Root — workspace scripts, no shared deps
├── apps/
│   ├── web/              # React + Vite frontend
│   │   ├── src/
│   │   │   ├── main.tsx          # Entry point
│   │   │   ├── App.tsx           # Root component
│   │   │   └── components/
│   │   │       ├── atoms/        # Smallest reusable units (Button, Input, Badge…)
│   │   │       ├── molecules/    # Atoms composed together (SearchField, Card…)
│   │   │       ├── organisms/    # Complex sections (Header, PostList…)
│   │   │       ├── templates/    # Page layouts (no real data)
│   │   │       └── pages/        # Templates + real data / route entry points
│   │   └── vite.config.ts
│   └── api/              # NestJS backend
│       ├── src/
│       │   ├── main.ts           # Bootstrap: NestFactory.create + listen
│       │   ├── app.module.ts     # Root module
│       │   ├── app.controller.ts # Route handlers
│       │   └── app.service.ts    # Business logic (injectable)
│       └── nest-cli.json
```

### Frontend — Atomic Design + Tailwind

Components live under `apps/web/src/components/` organized by Atomic Design level (atoms → molecules → organisms → templates → pages). Style exclusively with **Tailwind CSS** utility classes — avoid separate CSS files for component styles.

Every component must have a co-located test file (`ComponentName.test.tsx`) covering its essential usage (renders correctly, key interactions, and important props). Use Vitest + React Testing Library.

### Backend — REST Principles (API)

The API follows standard NestJS conventions: **Module → Controller → Service**. Each feature gets its own module under `apps/api/src/`. Follow these REST rules:

- **Resource-based URLs** — nouns, not verbs: `/posts`, `/posts/:id`, not `/getPosts`
- **Correct HTTP verbs** — `GET` (read), `POST` (create), `PUT`/`PATCH` (update), `DELETE` (remove)
- **Correct HTTP status codes** — `200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `404 Not Found`, `409 Conflict`, `422 Unprocessable Entity`
- **Stateless requests** — no server-side session state; each request must be self-contained
- **Consistent response shape** — collections return arrays; single resources return objects; errors return `{ message, statusCode }`

### Git — Conventional Commits
All commits in both `apps/web` and `apps/api` must follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body]
[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`  
**Scopes (optional):** `web`, `api`, or a feature name (e.g. `posts`, `auth`)

Examples:
```
feat(web): add PostCard molecule component
fix(api): return 404 when post not found
test(web): add tests for Button atom
refactor(api): extract posts service from app module
```

Breaking changes: append `!` after the type/scope and add `BREAKING CHANGE:` in the footer.

### Package Management
This repo uses **pnpm workspaces**. Run `pnpm install` from the root. To add a dependency to a specific app:
```bash
pnpm --filter web add <package>
pnpm --filter api add <package>
```
