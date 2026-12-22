# AGENTS.md

## Stack & layout
- Monorepo containing:
  - `web/`: The main SvelteKit web application deployed to Vercel (serves https://matiashernandez.dev).
  - `studio/`: Sanity Studio CMS.
- `web/src/routes/` — SvelteKit pages and endpoints.
- `web/src/routes/blog/post/<slug>/+page.svx` — existing markdown/SVX articles.
- Deploy target: Vercel (project `matias`, root directory `web`).

## Modernization Targets
- Upgrade `web/` to **Svelte 5** (Runes `$state`, `$derived`, `$props`, snippet/render tags) + modern SvelteKit 2 + `@sveltejs/adapter-vercel`.
- Adopt **Architecture B**: Database-backed content management with in-browser `/admin` rich-text editor for instant publishing, with offline Markdown export.
- Implement **Unified Multi-language Feed**: `[ All ] [ ES ] [ EN ]` tabs and badges instead of disjoint sub-sites.
- Modern **Minimalist Tech Creator UI**: Inspired by Kent C. Dodds and James Q. Quick, featuring dedicated podcast players (*Café con Tech*, *Control Remoto*), courses showcase, and *MicroBytes* newsletter capture.

## Current effort
- Site relaunch: open work is in GitHub issues (label `relaunch`); decisions in `.scratch/relaunch/map.md`. Earlier notes below may be outdated.

## Issue tracker
- GitHub issues (hard rule: all tracking goes there). See `docs/agents/issue-tracker.md`.

## Publishing posts
- Publishing API, and how to pick each post's cover photo: `docs/agents/publishing.md`.

## Domain docs
- `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
