# Feature Spec: SvelteKit Modernization & Complete Site Redesign

## Goal
Modernize matiashernandez.dev by:
1. Upgrading the web application to Svelte 5 and modern SvelteKit on Vercel.
2. Implementing Architecture B (database-driven content with web-based rich-text backoffice and markdown export).
3. Migrating and seeding existing SVX posts into the database schema while maintaining URL slug compatibility.
4. Redesigning the UI inspired by Kent C. Dodds and James Q. Quick (minimalist modern tech aesthetic, dedicated podcast embeds, unified bilingual feed, newsletter capture).

## Core Requirements
- **Framework**: Svelte 5 + SvelteKit 2 + Vite + Vercel Adapter.
- **Database**: Turso (LibSQL SQLite) or Supabase + Drizzle ORM.
- **Backoffice**: Protected `/admin` route with rich-text editor (TipTap/Milkdown) for instant publishing.
- **Migration & Backup**: Import existing SVX files -> DB, and export DB -> Markdown.
- **Language**: Unified feed with `[ All ] [ ES ] [ EN ]` tabs and badges.
- **UI Sections**:
  - Global Nav & Footer (theme toggle dark/light).
  - Home Hero & Positioning.
  - Featured / Latest Articles with filters.
  - Podcast Hub (*Café con Tech*, *Control Remoto*).
  - Uses Page (`/uses`).
  - Newsletter section (*MicroBytes*).
  - Article detail page with sticky TOC, reading time, code highlighting, and translation banner.
