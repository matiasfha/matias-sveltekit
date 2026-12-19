# Blog in Spanish around the three themes
Type: task
Status: resolved
Blocked by: 07
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Blog)

- Title/description in Spanish (now "Blog & Tutorials").
- Filters = the three themes for current posts; hide long-tail SEO tags from the filter bar (keep them on posts).

## From kentcdodds.com review (2026-12-18)
- Featured post at the top of /blog, then the grid.
- Search box + theme filters; cards: date, read time, title (summary optional).

## Answer
- Posts get a `theme` (`ai-native` | `fundamentos` | `en-publico`, null for the archive): column + migration `0002_post_theme.sql`, "Tema" select in the editor. Themes live in `THEMES` (`web/src/lib/site.ts`), shared with the home section.
- `/blog` (Spanish chrome): featured post (the `featured` flag, else newest) on top while unfiltered, then theme filters with counts (themes with no posts are hidden), search, grid. `/blog?tema=<slug>` opens filtered.
- `/blog/archivo`: language tabs (no emoji flags) + top 8 tags with "Ver todos".
- Cards: theme badge (falls back to first tag), date, "N min", video icon. Post header links its theme to `/blog?tema=…`; long-tail tags stay on posts.
- Verified on the dev server with 3 posts temporarily set to current with themes (reverted).
- Not checked visually (no screenshots this pass). Neon needs `pnpm db:migrate` for 0002.
