# Solo Social Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Solo Social web application — a personal expression platform with zero social interaction.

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
- **Frontend**: React + Vite + Tailwind CSS + Wouter
- **Auth**: Custom session-based auth (bcryptjs + token in localStorage)

## Artifacts

- **solo-social** (`/`): React + Vite web app — the main Solo Social application
- **api-server** (`/api`): Express 5 API server

## Features

- Email/password signup, login, forgot password, reset password
- Session-based authentication (Bearer token stored in localStorage)
- Notes CRUD: create, edit, delete, public/draft toggle
- Note cards with randomly assigned vibrant pastel background colors (10 palette)
- Static view counts (no interactions — no likes, comments, reposts)
- Personal dashboard with stats (total, public, drafts, views)
- Global public feed with pagination and feed stats
- Account deletion (removes all user data)
- Minimalist design with Inter font

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## DB Schema

- `users` — email, password_hash, display_name
- `sessions` — user_id, token, expires_at (30 day sessions)
- `password_reset_tokens` — user_id, token, expires_at (1 hour expiry)
- `notes` — user_id, title, content, status (public/draft), color_index, view_count

## Test Accounts

- alice@example.com / password123
- bob@example.com / password456

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
