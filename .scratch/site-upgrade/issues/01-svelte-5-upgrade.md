# Ticket 01: Svelte 5 & SvelteKit 2 Upgrade

Status: resolved
Type: task

## Goal
Upgrade `web/` to Svelte 5 and `@sveltejs/kit@^2`, ensuring build and preview scripts run cleanly with Svelte 5 runes support.

## Answer
- Upgraded `svelte` to `^5.57.3`, `@sveltejs/vite-plugin-svelte` to `^4.0.4`, `svelte-check` to `^4.7.8`, and `@sveltejs/adapter-vercel` to `^5.10.3`.
- Fixed mdsvex layout path resolution using `path.resolve` in `web/mdsvex.config/index.js`.
- Configured path aliases (`$components`, `$images`, `$utils`) in `svelte.config.js` under `kit.alias`.
- Restored `$lib/translations` and configured Vercel adapter runtime to `nodejs20.x`.
- Production build succeeded cleanly across all routes with Svelte 5 and Vercel output generated.
