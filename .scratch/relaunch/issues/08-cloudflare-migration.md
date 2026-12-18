# Move hosting Vercel → Cloudflare
Type: research
Status: open
Blocked by: 04

Why: Vercel Hobby forbids commercial use; Cloudflare free allows it.
Steps: check 3 MB Worker size limit first; adapter-vercel → adapter-cloudflare; replace ISR with cache headers; postgres.js with nodejs_compat (or Neon serverless driver); Sentry Cloudflare setup; move env vars; DNS cutover. Neon, Kit, Cloudinary, Better Auth unchanged.
