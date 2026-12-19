# Archive for historic content
Type: task
Status: resolved
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Archive, Empty states)

- Add `era` column ('actual' | 'archivo') to articles (or date cutoff); backfill all 97 existing posts as 'archivo'; editor field.
- `/blog` lists current posts only; `/blog/archivo` lists historic ones with Español/English filter.
- Banner on archived posts: "Parte del archivo · Puede estar desactualizado", linking to latest posts (uses the callout from 01).
- Home "Últimos artículos": current only + "Ver el archivo (97 artículos)". Empty state when no current posts: next publication + newsletter block.
- Done when: every old URL returns 200 and no archived post appears in current lists.
Replaces the old "English posts" question: English stays, inside the archive.

## Answer
- `articles.era` ('actual' | 'archivo', default 'actual'). Migration `web/drizzle/0001_archive_era.sql` marks every existing post 'archivo' (run `pnpm db:migrate` on Neon before deploy). Editor field "Sección".
- `/blog` = current posts (empty state + link to archive); `/blog/archivo` = historic, Español/English tabs. Both use `$components/ArticleList.svelte` + `$lib/server/articleList.ts`.
- Archived posts: "Parte del archivo · Puede estar desactualizado" callout (English on en posts) linking to `/blog`; back link goes to the archive.
- Home: current Spanish posts + "Ver el archivo (N artículos)"; empty state shows next scheduled date (title kept private) + newsletter box when enabled.
- Verified locally: all 99 sitemap URLs return 200; with one post flipped to 'actual' it shows on home, /blog and RSS, and not in the archive.
- Note: `scripts/copy-sqlite-to-pg.js` and `seed-posts.js` don't set era, so posts loaded with them after this migration become 'actual'.
