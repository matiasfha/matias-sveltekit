# Move hosting Vercel → Cloudflare
Type: research
Status: moved
Blocked by: 04

Why: Vercel Hobby forbids commercial use; Cloudflare free allows it.
Steps: check 3 MB Worker size limit first; adapter-vercel → adapter-cloudflare; replace ISR with cache headers; postgres.js with nodejs_compat (or Neon serverless driver); Sentry Cloudflare setup; move env vars; DNS cutover. Neon, Kit, Cloudinary, Better Auth unchanged.

## Moved
Tracked in GitHub issue #51 (2026-12-22).
