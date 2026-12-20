
# matiashernandez.dev
The re-design and re-implementation of my site but now with SvelteKit

## Setup

The app lives in `web/` (SvelteKit 2, Node 22, pnpm).

```sh
cd web
pnpm install
pnpm dev            # PGlite in ./.pglite, migrated on start; no env needed
```

Optional local `.env`: copy `web/.env.example` and set `ADMIN_EMAILS` + `DEV_BYPASS_AUTH=true` to use `/admin` without GitHub.

### Production checklist (Vercel)

Every variable, what it does and where to get it: [`web/.env.example`](web/.env.example).

1. Neon database → `DATABASE_URL` (production + preview), then `pnpm db:migrate` with it set.
2. GitHub OAuth app → `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`; plus `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `ADMIN_EMAILS`.
3. Cloudinary → the three `CLOUDINARY_*` keys (editor image upload).
4. Kit → `KIT_API_KEY`, `KIT_FORM_ID` (signup forms appear once both are set).
5. Sentry → `PUBLIC_SENTRY_DSN`; optional `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT` for source maps.

After adding a migration in `web/drizzle/`, run it against Neon before deploying code that needs it:

```sh
vercel env run -e production -- sh -c 'cd web && pnpm db:migrate'
```
