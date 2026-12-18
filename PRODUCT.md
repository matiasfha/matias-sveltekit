# Product

## Platform

web

## Users

- **Developers & learners (`es` / `en`):** Web, JavaScript, and TypeScript engineers looking for practical tutorials, architectural deep dives, courses, and developer-culture podcasts.
- **Prospective clients, hiring managers & recruiters:** People evaluating Matías Hernández's technical depth, communication clarity, and body of work for consulting engagements or senior engineering roles.
- **Author & operator (Matías Hernández):** Sole publisher authoring, editing, and exporting articles via the authenticated `/admin` backoffice.

## Product Purpose

Personal website and digital garden of Matías Hernández Arellano (`https://matiashernandez.dev`) for sharing practical software engineering knowledge across bilingual essays, podcasts, and courses, while serving as a credible professional portfolio and reference point to share with prospective clients and potential employers.

## Positioning

A lean, owner-controlled bilingual (`es` / `en`) digital garden and technical portfolio combining instant edge-database publishing (`/admin` backed by Neon Postgres and Better Auth) with full Git `.svx`/`.md` Markdown ownership—free of third-party CMS lock-in and sponsorship clutter.

Since Dec 2026 the site is also the home of an AI-native engineering consulting practice for software teams in LatAm (business plan: https://claude.ai/artifact/F9HT4SH4exocZSkxkT4hLh). It is Spanish-first and turns visitors into Kit newsletter subscribers and consulting leads (`/trabaja-conmigo`, `/escaner-ley-21719`, `/newsletter`).

## Operating Context

- **Public reading & evaluation:** Visitors arrive on the homepage or directly on article URLs via search/social links, filter the unified blog feed across Spanish (`es`) and English (`en`), jump between linked translations ("Also available in..."), explore *Café con Tech* & *Control Remoto* podcasts, browse egghead courses or `/uses`, and evaluate Matías's engineering work for client projects or roles.
- **Authoring & ownership:** Matías signs in at `/admin` via Better Auth (GitHub OAuth), writes or edits posts in-browser with zero build delay against Neon Postgres (Drizzle ORM; PGlite locally), and exports articles back to local `.svx`/`.md` files in Git.

## Capabilities and Constraints

- **Active repository & deploy target:** `/Users/matias/Development/matiasfha/matias-sveltekit` (`web/` root directory, SvelteKit 2 + Svelte 5 Runes + Tailwind CSS + `@sveltejs/adapter-vercel`, deployed on Vercel).
- **SEO & URL continuity:** Preserve existing `/blog/post/<slug>` URLs alongside `/blog/<slug>` routes and existing article metadata/Cloudinary assets.
- **Unified bilingual feed:** Articles exist in `es` and `en` without requiring strict 1:1 translation parity; paired articles link via `translation_id`.
- **Publishing constraints:** `/admin` (Turso + Drizzle + Better Auth + Markdown export) is the sole content management path; legacy `studio/` Sanity references are not the active publishing flow.
- **Newsletter:** Kit (formerly ConvertKit) via `src/lib/server/kit.ts` and the `/newsletter?/subscribe` action (`KIT_API_KEY`, `KIT_FORM_ID`). `NewsletterBox` appears on every page except `/newsletter`, `/escaner-ley-21719` and `/admin`.
- **Deprecated / removed:** the old *MicroBytes*/MailerLite capture, AdSense, Buy Me a Coffee and paid sponsorships (`Pricing.svelte`, `SponsorLayout.svelte`, `sponsor@matiashernandez.dev`) are no longer active and should be removed rather than expanded.
- **Undecided product facts:** Formal WCAG compliance tier beyond baseline semantic HTML/keyboard usability; privacy/analytics setup; when to publish the first client case study (only with real metrics).

## Brand Commitments

- **Identity:** Matías Hernández Arellano (`https://matiashernandez.dev`, `@matiasfha`) — Senior Software Engineer, Educator & Podcaster.
- **Voice:** Practical, direct, technically credible, and approachable in both Spanish and English.
- **Binding visual constraint (user-confirmed):** Electric Cyan & Sky Blue accent palette on neutral `zinc-950` dark / `white` light surfaces; the legacy `#1D172E` purple base is retired.

## Evidence on Hand

- Migrated and local SVX/Markdown technical articles under `web/src/routes/blog/post/<slug>/+page.svx` and Postgres database (Neon in production, PGlite in `web/.pglite` locally; legacy `web/local.db` copied via `pnpm db:copy-sqlite`).
- Podcast metadata and feeds for *Café con Tech* and *Control Remoto*.
- Published egghead.io course catalog (`web/src/routes/courses/`).
- Hardware/software setup reference (`web/src/routes/uses/+page.svx`).
- Cloudinary media assets (`res.cloudinary.com/matiasfha/...`).
- **Absences not to fabricate:** No client testimonials, fabricated case-study metrics, subscriber counters, or active sponsorship tiers.

## Product Principles

1. **Demonstrate Craft Through Knowledge:** Depth and clarity in essays, courses, and podcasts serve as the primary proof for learners, clients, and hiring teams alike.
2. **Seamless Bilingual Discovery:** Spanish and English content share one unified feed with translation bridges rather than isolated sub-sites.
3. **Permanent Content Ownership:** Edge-database speed for publishing never compromises local Git Markdown ownership.
4. **Protect Existing Link Equity:** Legacy article URLs and slugs stay durable across every structural or visual change.
5. **Keep the Surface Lean:** One promise ("Ingeniería AI-native para equipos de software en LatAm"), two actions (subscribe, book a free review). No ads or sponsorships.
