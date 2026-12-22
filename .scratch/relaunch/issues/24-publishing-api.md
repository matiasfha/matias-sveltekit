# Publishing API for agents + vertical Shorts
Type: task
Status: resolved
Source: Business plan, Personal site section (rev 23, 2026-12-22).

## Answer
- `POST /admin/api/articles` (Bearer `PUBLISH_TOKEN`, or an admin session): upsert by slug. Fields: title, description, content, tags[], theme, series, seriesPart, status (draft|published), publishedAt (future = scheduled), youtubeUrl, shortUrl, lang. New posts default to draft, era actual. Returns id, slug, status, publishedAt, created, url, previewUrl (201 on create).
- `PATCH /admin/api/articles`: same body, only the fields sent (e.g. youtubeUrl once the Short is up). 404 for unknown slug.
- The token also opens `POST /admin/api/upload` (multipart `file`). Other /admin paths still need the GitHub login. Token unset = API closed. Constant-time check (`$lib/server/publishApi.ts`, hooks.server.ts).
- YouTubeEmbed renders any `/shorts/` link at 9:16, max 360 px, centred (top-of-post video and the Short block). /links also picks a Short pasted in youtubeUrl.
- Tested locally: 403 without/with wrong token, create, upsert, patch, validation errors, 404, upload auth.
- Matías: add `PUBLISH_TOKEN` to Vercel production (see .env.example) and give it to the content-publish skill.
