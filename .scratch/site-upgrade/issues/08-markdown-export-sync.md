# Ticket 08: Markdown Export & Offline Backup

Status: resolved
Type: task
Blocked by: 02

## Goal
Implement export utility to dump all database articles back to local markdown / SVX files for 100% offline ownership.

## Answer
- Created standalone CLI sync utility `web/scripts/export-markdown.js`: Queries all database articles from SQLite/Turso and dumps them into `src/routes/blog/post/[slug]/+page.svx` with serialized YAML frontmatter (`title`, `date`, `description`, `banner`, `keywords`, `lang`, `status`, `canonical`, `translationId`, `featured`).
- Added script to `package.json`: `"export-posts": "node scripts/export-markdown.js"`.
- Built Admin Export view at `src/routes/admin/export/+page.server.ts` & `src/routes/admin/export/+page.svelte`: Provides a 1-click "Sync to Git Files" button in the backoffice UI with real-time sync count feedback, plus terminal instructions.
- Successfully executed export script: Exported all 97 database articles into local `.svx` files ensuring 100% offline data ownership and Git parity.
- Verified with full production build (`pnpm run build` completed cleanly, code 0).
