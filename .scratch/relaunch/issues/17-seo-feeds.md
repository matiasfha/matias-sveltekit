# SEO, feeds, sitemap
Type: task
Status: resolved
Blocked by: 07
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (SEO and housekeeping)

Done: `lang="es"`, DB-backed RSS and sitemap. Missing:
- `hreflang` where an English version exists (`translationId`).
- RSS = current posts only; archive gets a separate feed or none.
- Sitemap keeps current + archived posts.

## Comments
- 2026-12-18: hreflang done (`es`/`en` + `x-default` → Spanish version) on `/blog/[slug]` when a published translation exists. Sitemap already lists every public post with no era filter, so archived posts stay in once 07 lands. Remaining: RSS = current posts only, which needs 07's `era` column.

## Answer
- hreflang on translated posts (see comment above).
- RSS: current posts only (`era = 'actual'`); the archive has no feed. Until the first current post ships, the feed is empty.
- Sitemap: all public posts (current + archived) plus `/blog/archivo`.
