# Ticket 05: Home Page & Media Hub

Status: resolved
Type: task

## Goal
Implement modern hero section, podcast players/showcase (*Café con Tech*, *Control Remoto*), courses section, and newsletter capture.

## Answer
- Updated [`src/routes/+page.server.ts`](src/routes/+page.server.ts) to query latest articles directly from the Turso/SQLite database and load podcast/course information.
- Created [`src/components/ModernHero.svelte`](src/components/ModernHero.svelte) with high-authority tech creator positioning, avatar glow, direct action CTAs, and social links.
- Created [`src/components/PodcastSection.svelte`](src/components/PodcastSection.svelte) showcasing *Café con Tech* and *Control Remoto* with badges and direct listening links.
- Created [`src/components/LatestArticlesSection.svelte`](src/components/LatestArticlesSection.svelte) displaying database-backed articles with language badges (`[ES]` / `[EN]`), tags, reading time, and thumbnail previews.
- Created [`src/components/NewsletterSection.svelte`](src/components/NewsletterSection.svelte) featuring high-converting MicroBytes weekly newsletter capture.
- Assembled modern home page in [`src/routes/+page.svelte`](src/routes/+page.svelte) and verified with full production build.
