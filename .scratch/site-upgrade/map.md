# Map: Site Upgrade & Redesign

## Decisions So Far
- [0001-architecture-b-content-storage-and-backoffice.md](../../docs/adr/0001-architecture-b-content-storage-and-backoffice.md): Database content with web backoffice and markdown export.
- [0002-multi-language-unified-feed.md](../../docs/adr/0002-multi-language-unified-feed.md): Unified chronological feed with `[ All ] [ ES ] [ EN ]` tabs and badges.
- [0003-svelte-5-and-modern-tech-ui.md](../../docs/adr/0003-svelte-5-and-modern-tech-ui.md): Svelte 5 + minimalist tech creator aesthetic.
- [01-svelte-5-upgrade.md](issues/01-svelte-5-upgrade.md): Upgraded to Svelte 5 (`5.57.3`), `@sveltejs/vite-plugin-svelte@4`, `@sveltejs/adapter-vercel@5.10.3`. Production build verified.
- [02-database-and-orm-setup.md](issues/02-database-and-orm-setup.md): Configured Turso (@libsql/client), Drizzle ORM schema, Better Auth, and SvelteKit hooks with successful migration and Vercel build.
- [03-svx-content-migration-script.md](issues/03-svx-content-migration-script.md): Created migration seeder script `web/scripts/seed-posts.js`. Migrated all 97 articles (67 Spanish, 30 English, 10 translation pairs) into SQLite/Turso with 100% slug fidelity.
- [04-design-system-and-layout.md](issues/04-design-system-and-layout.md): Implemented modern Svelte 5 layout with glassmorphism NavBar, Lucide icons, ThemeToggle (dark/light), and unified Footer.
- [05-home-and-media-hub.md](issues/05-home-and-media-hub.md): Built ModernHero, PodcastSection (*Café con Tech*, *Control Remoto*), LatestArticlesSection from DB, and MicroBytes Newsletter capture.
- [06-article-feed-and-reader.md](issues/06-article-feed-and-reader.md): Built unified bilingual feed at `/blog` (language tabs, search, topic filter) and dynamic reader at `/blog/[slug]` (bilingual banner, sticky TOC, syntax highlighting, related articles, 301 legacy redirects).
- [07-backoffice-editor.md](issues/07-backoffice-editor.md): Built full backoffice at `/admin` with protected Better Auth layout, login screen, articles dashboard with stats/filters/status toggles, and reusable Svelte 5 ArticleEditor for instant publishing.
- [08-markdown-export-sync.md](issues/08-markdown-export-sync.md): Built CLI script `pnpm export-posts` and 1-click `/admin/export` UI to synchronize database content back into Git SVX files for offline ownership.

## Tickets
- [01-svelte-5-upgrade.md](issues/01-svelte-5-upgrade.md) - Status: resolved
- [02-database-and-orm-setup.md](issues/02-database-and-orm-setup.md) - Status: resolved
- [03-svx-content-migration-script.md](issues/03-svx-content-migration-script.md) - Status: resolved
- [04-design-system-and-layout.md](issues/04-design-system-and-layout.md) - Status: resolved
- [05-home-and-media-hub.md](issues/05-home-and-media-hub.md) - Status: resolved
- [06-article-feed-and-reader.md](issues/06-article-feed-and-reader.md) - Status: resolved
- [07-backoffice-editor.md](issues/07-backoffice-editor.md) - Status: resolved
- [08-markdown-export-sync.md](issues/08-markdown-export-sync.md) - Status: resolved
