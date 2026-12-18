# Ticket 06: Unified Article Feed & Reader

Status: resolved
Type: task
Blocked by: 02, 04

## Goal
Implement blog listing with `[All] [ES] [EN]` filter tabs and badges, plus reader page with sticky TOC, reading time, code highlighting, and translation banner.

## Answer
- Created `src/lib/server/renderMarkdown.ts`: server-side markdown processor using `mdsvex` and `github-slugger`. Automatically transforms embedded `<YouTube>`, `<Podcast>`, `<Buzzsprout>`, `<TLDR>`, and `<Disclaimer>` components into responsive HTML elements, provides Prism syntax-highlighted code blocks, and extracts hierarchical Table of Contents with linkable anchor IDs.
- Implemented `src/routes/blog/+page.server.ts` & `src/routes/blog/+page.svelte`: Unified feed querying all articles from Turso/SQLite with real-time responsive client filtering:
  - Language tabs `[ All ] [ 🇪🇸 Español ] [ 🇬🇧 English ]` with counts.
  - Search input filtering title, description, and tags.
  - Interactive topic tag pills with counts.
  - Card grid featuring language badges, topics, dates, reading times, and hover effects.
  - Empty search state with reset button.
- Implemented `src/routes/blog/[slug]/+page.server.ts` & `src/routes/blog/[slug]/+page.svelte`: Dynamic reader route querying article by slug:
  - Bilingual notice banner linking paired Spanish <-> English translations (`translation_id`).
  - Hero header with badges, author info, share controls (X, LinkedIn, Copy link).
  - Two-column responsive desktop layout with sticky Table of Contents and newsletter capture.
  - Bottom author bio card, Buy Me a Coffee widget, and related articles grid.
- Added legacy 301 redirect in `src/routes/blog/post/+layout.server.ts` to forward `/blog/post/[slug]` directly to `/blog/[slug]` preserving 100% SEO backlinks.
- Verified with full production build (`pnpm run build` completed cleanly, code 0).
