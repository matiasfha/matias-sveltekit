# Design pass: hierarchy, components, reading, a11y
Type: task
Status: moved
Owner: Matías reviews, Claude implements
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (section 2)

- Accent cyan only on primary actions and key highlights; everything else neutral.
- Each page: one headline, one supporting paragraph, one primary button, one quiet secondary link. Max two CTAs in view.
- Keep the photo on home and Sobre mí. Credentials strip short, next to the hero.
- Standard components: newsletter block (full + compact footer), post card (theme badge, title, one-line summary, date, video icon), series nav, callout (scanner + archive banner), code block matching the scanner page.
- Articles: 65–75 characters per line, generous section spacing.
- Mobile first: hero, newsletter block and primary button visible without scrolling on a phone.
- WCAG AA contrast in light and dark (incl. accent on buttons), alt text, form labels, visible focus.
- Shared branding with videos/OG images (same type, colours, logo).
Claude has only checked status codes, never the visuals. Matías: add findings under Comments.

## Done (2026-12-18, Claude; checked with screenshots, 390px + 1440px, light + dark)
- Cyan only on the page's primary button and prose links/code. Eyebrows, badges, bullets, nav/footer hovers, filters are neutral. Nav "Trabaja conmigo" is now neutral solid (zinc-900 / white) so it doesn't compete.
- One primary + one quiet link (`.link-quiet`) in home hero, Trabaja conmigo hero, error page, teasers.
- Home hero: credentials shortened (`site.ts`), moved under the CTA; primary button visible at 390×844 without scrolling.
- Components: `ArticleCard` (badge, title, 1-line summary, date, video icon) used on home, /blog, related; `NewsletterBox variant=full|compact`; `Callout` (translation banner now; archive banner for 07); `SeriesNav` (waiting for issue 10 fields); `.code-surface` + prose `pre` share the scanner's zinc-950 surface.
- Newsletter placement: full block after articles and at the end of /blog; compact in footer; removed from the global layout (so /trabaja-conmigo has one action).
- Articles: `max-w-[70ch]`, h2 mt-16 / h3 mt-12, links underlined, no literal backticks on inline code, dark-mode `<strong>` fixed (was invisible).
- A11y: global `:focus-visible` outline (beats `focus:outline-none`); light cyan text bumped to cyan-700 (5.4:1); `text-zinc-500` without dark variant fixed; Tailwind 3.1 had no `line-clamp` → `.clamp-N`; decorative images `alt=""`, hero photo alt; search label; `aria-pressed` on filters; `aria-current`, `aria-controls` in nav.
- Contrast checked: button 11:1, links 5.4:1 / 11:1, muted 7.7:1, focus ring 3.7:1.

## Not done / for Matías
- Shared branding with videos/OG: not started. Tokens to reuse: Poppins 900 headlines, zinc-950 bg, cyan-400 accent, round avatar logo. Per-post OG image is in issue 10.
- /about is the old Sanity page; photo + layout go with issue 11. /blog copy is still English (issue 12). /topic and /articles still use legacy cards.
- One article shows an empty black embed box (ts-pattern post, after the intro): check the embed.
- Review the screenshots visually; nothing committed yet.

## Done (2026-12-18, second pass; screenshots checked)
- Empty/flat video embeds: `@tailwindcss/aspect-ratio` disabled core `aspect-video`, so every YouTube iframe collapsed to ~150px. Plugin removed (its `aspect-w/h` classes were only in unused legacy cards). Top-of-post and inline embeds are 16:9 again.
- `/topic/[tag]` rebuilt: reads tagged articles from the DB (was legacy file posts + Sanity), new header, `ArticleCard` grid, guest articles section, empty state. Old URLs keep working. Removed the GROQ string interpolation of the URL param.
- `/articles` (guest writing) rebuilt in the same style with `ArticleCard`.
- `ArticleCard` hides the date when missing (guest articles showed "Invalid Date").
- Café con Tech: archived and domain lost (cafecon.tech is someone else's now). `PODCAST_URL` → Spotify show; author box, stats link and old post links (rewritten at render) use it. Credential now "Creador del podcast Café con Tech".

## Still open
- Shared branding with videos/OG → issue 10.
- Unused legacy components (`PostCard`, `ContentCard`, `Featured`, `Favorites`, `Latest`, `Hero`, `PodcastSection`?) can be deleted in a cleanup pass.
- Matías: visual review.

## Done (2026-12-18, third pass: impeccable polish + animation review)
- Removed section eyebrows that repeated the heading (home sections, /blog, /topic, /articles, /courses, /newsletter, /trabaja-conmigo). `.eyebrow` is now sentence case, not mono (DESIGN.md Functional Monospace Rule); kept only where it carries facts (scanner date, series, video of the week).
- Themes: dropped 01/02/03 (not a sequence) and the card kit → ruled definition list. Stats: same ruled style, tabular numerals, no cards. "Paso N" not mono.
- Post header (mobile): breadcrumb no longer wraps (title crumb hidden < sm); header shows 3 distinct tags (linked to /topic) instead of 20+; title is above the fold at 390px. Copy button localized + aria-live.
- Motion: one authored moment (home hero entrance, 70ms stagger, strong ease-out, reduced-motion → fade); button press scale(0.97) 160ms; hover lift gated to fine pointers; `--ease-out` token.
- Browser surfaces: themed ::selection, caret, accent-color, scrollbar.
- Sanity banners served at 800px WebP (one was a 4 MB PNG → 55 KB).
- Credentials strip: new copy from the plan (single column).
- Detector: one false positive (gray-on-color merged two adjacent CSS rules).

## Still open
- /blog copy and filters (issue 12; English title, emoji flags, long-tail tags).
- ~~Confirm company spellings~~ Confirmed: WillDom, Gun.io.
- Code review fixes: topic chip href trims the tag; cafecon.tech rewrite only touches `href` values (images untouched) and also catches `//` and scheme-less links.

## Done (2026-12-18, fourth pass: apple-design review)
- Tap targets: footer links ~32px tall ("X" → "X (Twitter)"); post share/copy buttons 44px; post tag chips + lang badge 30px.
- Prism comment colour #637777 → #8a9b9b (4.2:1 → 6.9:1 on #09090b).
- Remaining from that review belong to issue 12: /blog English chrome, "All (97)" vs home "87" (translations counted twice), long tag cloud on mobile (show top 8 + "Ver todos").

## Moved
Tracked in GitHub issue #45 (2026-12-22).
