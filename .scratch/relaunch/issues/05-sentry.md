# Turn on Sentry + GitHub issue alerts
Type: task
Status: resolved

Code done (commit 2c41b2d). Needs: Sentry SvelteKit project, `PUBLIC_SENTRY_DSN` in Vercel (prod + preview); optional `SENTRY_AUTH_TOKEN`/`SENTRY_ORG`/`SENTRY_PROJECT` for source maps.
GitHub issues: Sentry → Integrations → GitHub, then issue alert "new issue" → "Create a new GitHub issue".

## Answer
Sentry project `matias-hernandez/matiashernandez-dev`. Vercel: `PUBLIC_SENTRY_DSN` (prod + preview), `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` (prod). Test error from dev reached Sentry with a readable stack (resolved). Traces 100% in dev, 10% on Vercel. SDK pinned ~11.28 (pnpm minimum release age). No Session Replay: conflicts with the privacy page. GitHub issue alerts set up by Matías in Sentry.
