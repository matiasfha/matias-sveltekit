# Ticket 04: Modern Minimalist Design System & Layout

Status: resolved
Type: task

## Goal
Build base layout with modern typography, dark/light theme toggle, responsive header, and footer.

## Answer
- Installed `lucide-svelte` icons.
- Built [`src/components/ThemeToggle.svelte`](src/components/ThemeToggle.svelte) using Svelte 5 runes (`$state`, `$effect`), persisting user theme preference to localStorage and updating DOM classes with zero theme flicker.
- Re-architected [`src/components/NavBar.svelte`](src/components/NavBar.svelte) into a modern glassmorphism header with reactive mobile navigation and Lucide icons.
- Designed clean, high-authority [`src/components/Footer.svelte`](src/components/Footer.svelte) highlighting Matías's role, podcast networks (*Café con Tech*, *Control Remoto*), courses, social networks, and RSS feed.
- Migrated [`src/routes/+layout.svelte`](src/routes/+layout.svelte) to Svelte 5 snippets (`{@render children()}`), successfully verified with production build.
