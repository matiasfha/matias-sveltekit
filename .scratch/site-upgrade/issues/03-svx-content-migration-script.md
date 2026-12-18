# Ticket 03: SVX Content Migration & Seeder

Status: resolved
Type: task

## Goal
Create a script to parse all existing `+page.svx` files in `web/src/routes/blog/post/` (reading frontmatter and markdown body) and seed them into the database.

## Answer
- Created automated migration script in [`web/scripts/seed-posts.js`](web/scripts/seed-posts.js) and added `pnpm seed` script in `web/package.json`.
- Parsed all 97 SVX articles under `src/routes/blog/post/`, extracting normalized slugs, YAML frontmatter, Cloudinary banners, tags, reading time, and language.
- Implemented automatic translation pair discovery: paired 10 sets (20 articles) sharing publication timestamps and topics, linking them with a shared `translation_id`.
- Successfully migrated and inserted 97 articles (67 Spanish, 30 English) into the database with zero errors.
