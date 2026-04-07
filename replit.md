# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### GAKI Studio (`artifacts/gaki-studio`)
- Expo mobile app — immersive streaming companion UI
- **Phase 1 UI Scaffold**: streaming screen with viewfinder overlay, floating nav pill, breakout action button
- Brand tokens: dark background `#0a0a0a`, gold primary `#f5c518`, violet accent `#9d6feb`, live orange `#f97316`
- State management: Zustand (`store/streamStore.ts`) — `idle` ↔ `desktop_live`
- Key components: `TopBranding`, `ViewfinderOverlay`, `FloatingNav` (BlurView pill), `ActionButton` (breakout), `LiveIndicator`

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
