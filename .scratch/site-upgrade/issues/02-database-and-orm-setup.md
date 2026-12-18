# Ticket 02: Turso Database, Drizzle ORM, and Better Auth Setup

Status: resolved
Type: task

## Goal
1. Install `@libsql/client`, `drizzle-orm`, `drizzle-kit`, `better-auth`.
2. Configure Turso connection in `src/lib/server/db/index.ts` and Drizzle schema for articles and Better Auth tables.
3. Configure Better Auth in `src/lib/server/auth.ts` and SvelteKit hooks in `src/hooks.server.ts`.

## Answer
- Installed `@libsql/client@^0.18.0`, `drizzle-orm@^0.45.4`, `better-auth@^1.7.25`, and `drizzle-kit@^0.31.11`.
- Created database schema in [`src/lib/server/db/schema.ts`](src/lib/server/db/schema.ts) with `articles` (slug, title, description, content, banner, tags, lang, status, publishedAt, readingTime, translationId, featured) and Better Auth tables (`user`, `session`, `account`, `verification`).
- Configured connection in [`src/lib/server/db/index.ts`](src/lib/server/db/index.ts) with Turso LibSQL support and offline `file:local.db` fallback.
- Configured Better Auth in [`src/lib/server/auth.ts`](src/lib/server/auth.ts) with GitHub OAuth and email/password support using Drizzle SQLite adapter.
- Configured SvelteKit hooks in [`src/hooks.server.ts`](src/hooks.server.ts) and types in [`src/app.d.ts`](src/app.d.ts).
- Generated initial Drizzle migration (`drizzle/0000_faulty_obadiah_stane.sql`) and verified complete production build with Vercel adapter.
