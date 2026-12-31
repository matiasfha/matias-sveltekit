# Relaunch: map

Branch `site-relaunch` (not pushed). Preview: https://matias-cqp92zvqe-matiasfhs-projects.vercel.app
Source of intent: business plan doc https://claude.ai/artifact/F9HT4SH4exocZSkxkT4hLh ("Personal site" section) and the Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (features, design, content, checklist).

## Notes (facts a new session needs)
- App in `web/`. SvelteKit 2 + Svelte 5, Tailwind 3.1, Drizzle on Neon (prod) / PGlite in `web/.pglite` (local, auto-migrates).
- Content lives in the DB (97 articles copied). Authoring at `/admin` (Better Auth, GitHub login, `ADMIN_EMAILS` allowlist).
- Local dev: Node 22 (`web/.nvmrc`). Local `DEV_BYPASS_AUTH=true` in `web/.env` signs you in as admin.
- Vercel CLI: `env -u VERCEL_TOKEN vercel ... --scope matiasfhs-projects`, run from repo root (project root dir = `web`).
- Newsletter hidden until `KIT_API_KEY` + `KIT_FORM_ID` set. Sentry off until `PUBLIC_SENTRY_DSN` set.
- Never commit `.env*`, `.pglite`, `local.db`. Secrets are added by Matías, not pasted into Claude.
- Design rules: root `DESIGN.md`. Product direction: root `PRODUCT.md`.

## Decisions so far
- Tracking moved to GitHub issues (label `relaunch`, #44–#51); this file keeps decisions only (2026-12-22).
- Product waitlists stay closed until that work starts; /cursos shows past courses only (#48). Scanner keeps its "Avísame" waitlist (tag `scanner-waitlist`) (#49).
- Booking: https://cal.com/matiasfh/consultoria (#47). Sobre mí at /sobre-mi; Clevertech is now Lumenalta.
- Spanish first; /trabaja-conmigo light (free 30-min review, only diagnosis priced "Desde CLP 400.000"); keep /uses and old courses; Kit for newsletter.
- Backoffice: CodeMirror markdown + live preview, scheduling, Kit draft, YouTube field, preview links. Neon Postgres.
- No IaC (free tiers, ~10 vars): use `.env.example` + checklist instead (issue 09).
- Sentry project matiashernandez-dev; no Session Replay (privacy promise) (issue 05).
- Products in `$lib/products.ts`, waitlist until a checkout URL is set; /cursos = Cursos y talleres (issue 20). Series hubs at /blog/serie/[slug] (21). /links + `short_url` on posts (22). "Para tu equipo" on /trabaja-conmigo (23). Developer-first home/header (19). Products hidden until `PRODUCTS_LIVE` (20).
- Publishing API: POST/PATCH /admin/api/articles + upload with Bearer PUBLISH_TOKEN (issue 24). /sobre-mi replaces Sanity /about (11, roles to confirm).
- Developer-first audience (decided 2026-12-22). Every page does one of three things, in order: get a subscriber, sell a product, start a consulting conversation (inbound only, never the main CTA). One main action per page, max two CTAs in view. Diagnosis stays "Desde CLP 400.000".
- Old content stays as an archive (English included); every existing URL keeps working.
- Hosting: move Vercel → Cloudflare after launch polish (Vercel Hobby is non-commercial) (issue 08).
- /trabaja-conmigo audience: any team size, any stack with git + CI, no budget line. Case studies live in `CASE_STUDIES` (`$lib/site`), hidden while empty (issue 13).
- Archive: `articles.era` (actual | archivo); all 97 pre-relaunch posts are archivo. /blog = current, /blog/archivo = historic. Neon migrated 2026-12-19 (issue 07).
- RSS = current posts only (empty until the first new post); sitemap keeps every post; hreflang on translated pairs (issue 17).
- Blog themes: `articles.theme` (THEMES in `$lib/site`); /blog filters by theme with a featured post, archive filters by language + tag (issue 12).
- Post template: series fields + SeriesNav, CTA by theme, generated OG image at /blog/[slug]/og.png (issue 10). Shorts not done.

- Identity: Matías's handwriting and `llaves` (the Shorts' character) are the site's signature, on top of the same palette and Poppins (#68, 2026-12-30).
- Articles are the main conversion page: signup inside the post (`post-inline`) plus the one at the end, Spanish posts only; consulting is mentioned once (#68, #69).
- Home order is now hero with reader → tools (skills, scanner) → stats → "¿Tu equipo?". The reader replaces the series and latest posts sections; two forms: hero and footer (#72).
- The menu shows Skills instead of Escáner until the scanner launch (#73, #49).
- Privacy page at /privacidad; consent line built into every newsletter form (issue 16).
- Env vars documented in web/.env.example + README checklist (issue 09).
- Speed: Sentry loads after the page in the browser, only latin fonts with resized fallbacks, and Git copies of posts live in `web/content/posts`, outside the routes (2026-12-31).
- English posts carry the inline signup too, saying the newsletter is in Spanish; Kit tag `post-en` (2026-12-31).
## Order
1. Polish, pre-launch: 01 design, 03 booking, 07 archive, 11 Sobre mí, 10 post template, 12 blog, 13 trabaja conmigo, 17 SEO, 18 home stats + footer. (02 copy done.)
2. Launch: 04 (blocked by 01, 02, 03, 07, 11).
3. After launch: 16 privacy → 06 newsletter → 15 waitlists; 14 analytics; 05 Sentry; 09 .env.example.
4. 08 Cloudflare.
