# 3. Svelte 5 & Modern Minimalist Tech UI

Date: 2026-11-17

## Status
Accepted

## Context
The site's UI and frontend stack needs modernizing. Matías prefers the high-authority, polished aesthetic of prominent tech creators like Kent C. Dodds and James Q. Quick. The site needs to showcase not only articles, but also podcasts (*Café con Tech*, *Control Remoto*), courses (egghead), and the *MicroBytes* newsletter.

## Decision
1. Upgrade `web/` to **Svelte 5** with runes (`$state`, `$derived`, `$props`) and snippets (`{#snippet ...}`, `{@render ...}`).
2. Upgrade to `@sveltejs/kit@^2` and `@sveltejs/adapter-vercel`.
3. Design System: Modern Minimalist Tech aesthetic using Tailwind CSS, Geist/Inter typography, Lucide Svelte icons, high-contrast dark/light mode.
4. Key Hubs:
   - Hero: Senior Software Engineer, Educator & Podcaster.
   - Media Hub: Dedicated podcast players/cards for *Café con Tech* and *Control Remoto*.
   - Articles Hub: Unified feed with language filters, reading time, syntax highlighting.
   - Newsletter: Prominent *MicroBytes* subscription capture.
   - Uses Page: Gear and software setup.
