# Launch to production
Type: task
Status: moved
Blocked by: 01, 02, 03, 07, 11

1. Matías creates GitHub OAuth app (homepage https://matiashernandez.dev, callback https://matiashernandez.dev/api/auth/callback/github) and adds `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` to Vercel production himself.
2. Push `site-relaunch`, merge to `main` (only with Matías's go-ahead).
3. Verify prod routes, every old URL still 200, `/admin` login, RSS, sitemap.
Note: live site currently 500s on requests without Accept-Language; the branch fixes it.

## Moved
Tracked in GitHub issue #44 (2026-12-22).
