---
name: Matías Hernández — The Precision Studio
description: Warm-technical, sharp dark-first design system pairing Obsidian Ink surfaces with high-contrast Electric Cyan accents for bilingual technical reading and engineering craft.
colors:
  electric-cyan: "#22d3ee"
  electric-cyan-core: "#06b6d4"
  electric-cyan-deep: "#0891b2"
  sky-signal: "#38bdf8"
  sky-accent: "#0ea5e9"
  obsidian-ink: "#09090b"
  slate-surface: "#18181b"
  graphite-elevated: "#27272a"
  ash-muted: "#a1a1aa"
  steel-muted: "#52525b"
  paper-white: "#ffffff"
  paper-tinted: "#fafafa"
  pebble-border: "#e4e4e7"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "0em"
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "0.05em"
  code:
    fontFamily: "\"Fira Code\", \"Anonymous Pro\", monospace"
    fontSize: "0.9rem"
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: "-0.02em"
rounded:
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.electric-cyan}"
    textColor: "{colors.obsidian-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "#67e8f9"
  button-secondary:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.pebble-border}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "12px 24px"
  input-search:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.paper-white}"
    typography: "{typography.body}"
    rounded: "{rounded.2xl}"
    padding: "10px 36px 10px 40px"
  chip-tab-active:
    backgroundColor: "{colors.graphite-elevated}"
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.xl}"
    padding: "8px 16px"
  chip-badge-lang:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.pebble-border}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  card-article:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  nav-bar:
    backgroundColor: "{colors.obsidian-ink}"
    textColor: "{colors.paper-white}"
    height: "64px"
    padding: "0 24px"
  banner-translation:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.pebble-border}"
    rounded: "{rounded.2xl}"
    padding: "16px"
---

# Design System: Matías Hernández — The Precision Studio

## Overview

**Creative North Star: "The Precision Studio"**

The Precision Studio balances a warm-technical personal archive with senior engineering discipline. Built dark-first on Obsidian Ink canvases with high-contrast Electric Cyan signals, the system removes visual ornament so long-form bilingual prose, code snippets, podcasts, and editorial photography command full attention.

Surface layering stays refined and restrained: quiet hairline borders define cards and controls at rest, reserving frosted glass and minimal ambient cyan elevation for the sticky navigation bar and primary actions. Every choice exists to make technical reading comfortable and to signal craft to developers, clients, and hiring teams alike.

**Key Characteristics:**
- **Dark-first clarity:** Deep Obsidian Ink canvases paired with crisp white headings and muted zinc metadata.
- **Surgical cyan signal:** Electric Cyan marks the page's one primary action, plus prose links and inline code inside articles. Filters, badges, nav and footer stay neutral.
- **Unified chrome:** Navigation and footer merge into the page canvas via subtle transparency and hairline dividers rather than opaque gray bands.
- **Clean code-prose separation:** Poppins drives all UI and article prose while monospace faces stay reserved for code blocks, inline code, and literal slugs.
- **One authored moment:** the home hero settles in on first paint; nothing else on the site animates on its own.

## Colors

A dark-first neutral foundation anchored by Obsidian Ink and Slate Surface, punctuated strictly by Electric Cyan and Sky Blue interactive signals and paired with a crisp Paper White light theme.

### Primary
- **Electric Cyan** (`#22d3ee`): The primary CTA fill (paired with Obsidian Ink text, 11:1), dark-mode prose links, inline code highlights, and the dark-mode focus ring.
- **Electric Cyan Core** (`#06b6d4`): Search border focus states and the primary CTA glow.
- **Electric Cyan Deep** (`#0891b2`): Light-mode focus ring, caret and form accent color. Light-mode prose links and inline code step one shade darker (cyan-700, 5.4:1 on white) to pass AA.

### Secondary
- **Sky Signal** (`#38bdf8`) & **Sky Accent** (`#0ea5e9`): Held in reserve. No current surface uses them; they are the only hues allowed next to cyan if one is ever needed.

### Neutral
- **Obsidian Ink** (`#09090b`): Primary dark-mode page canvas, sticky frosted navbar base, and dark foreground text on primary cyan buttons.
- **Slate Surface** (`#18181b`): Elevated card backgrounds, filter pill tracks, search inputs, and primary heading ink in light mode.
- **Graphite Elevated** (`#27272a`): Active segmented tab fills in dark mode, structural hairline borders (`1px`), and dark hover fills.
- **Ash Muted** (`#a1a1aa`) & **Steel Muted** (`#52525b`): Reading-time metadata, dates, and secondary body copy in dark and light modes respectively.
- **Paper White** (`#ffffff`), **Paper Tinted** (`#fafafa`), & **Pebble Border** (`#e4e4e7`): Light-mode page canvas, subtle card tint, and light hairline borders.
- **Semantic State Accents (Admin & Status):** Emerald (`#10b981`) for published states, Amber (`#f59e0b`) for drafts, and Red (`#ef4444`) only for destructive delete actions.

### Named Rules
**The Unified Canvas Rule.** Top navigation and footer must inherit the page canvas (`#09090b` dark / `#ffffff` light) using transparency or glass blur plus subtle borders; never reintroduce detached opaque gray bars or the retired purple `#1D172E` wash.
**The Cyan Discipline Rule.** Restrict brand color expression to Electric Cyan and Sky Blue; do not introduce competing violet, neon-pink, or multi-hue gradients.
**The One Cyan Action Rule.** In any viewport, the only cyan fill is the page's primary action. Secondary actions are neutral underlined links; active filters and chips invert to solid ink (`#18181b` light / `#ffffff` dark).

## Typography

**Display Font:** Poppins (with `sans-serif` fallback)
**Body Font:** Poppins (with `sans-serif` fallback)
**Label/Mono Font:** Fira Code / Anonymous Pro (with `monospace` fallback)

**Character:** Approachable geometric warmth from Poppins keeps long-form Spanish and English reading inviting and legible, while Fira Code delivers crisp tab-size-2 clarity inside dark syntax-highlighted blocks.

### Hierarchy
- **Display** (`900`, `3.75rem` / `60px` desktop `6xl`, `1.1` line-height, `-0.025em` tracking): Hero statement and blog article `h1` titles only.
- **Headline** (`800`, `1.875rem` / `30px`, `1.2` line-height, `-0.025em` tracking): Major homepage section headers (`Latest Articles`, `Podcasts & Audio Shows`) and admin dashboard header.
- **Title** (`700`, `1.25rem` / `20px`, `1.375` line-height): Article card titles, podcast titles, and related-article headings.
- **Body** (`400`, `1rem` / `16px`, `1.625` line-height): Standard UI copy and article prose, constrained to comfortable reading columns (`max-w-3xl` / ~65–75ch in article reading views).
- **Label** (`700`, `0.75rem` / `12px`, `0.05em` uppercase tracking): Sticky table-of-contents header and footer column titles only.
- **Meta** (`500`, `0.875rem` / `14px`, sentence case, muted): A factual line above a heading when it carries information (scanner launch date, series position, "Video de la semana"). Never a section name.
- **Code** (`500`, `0.9rem`, `1.7` line-height, `-0.02em` tracking): Syntax-highlighted code blocks, inline code spans, and admin URL slug previews.

### Named Rules
**The Functional Monospace Rule.** Reserve `Fira Code` and `Anonymous Pro` strictly for code snippets, inline code, and literal URL slugs; keep article prose, labels, step numbers and interface controls in `Poppins`.
**The No Eyebrow Rule.** A heading carries its own weight. No uppercase kicker above section headings; if a heading needs a label to make sense, rewrite the heading.
**The Real Sequence Rule.** Numbered markers ("Paso 1") only for content that is an actual sequence. Parallel items (themes, stats) use a ruled list: a `1px` top border and no number.

## Layout

Content lives inside a centered `1280px` (`max-w-7xl`) application shell with responsive horizontal gutters (`16px` mobile, `24px` tablet, `32px` desktop) and `32px` vertical main padding.

Long-form reading views (`/blog/[slug]`) narrow to a `1152px` (`max-w-6xl`) 12-column grid pairing an 8-column reading column with a sticky 4-column sidebar (`top: 96px`) housing the Table of Contents. Homepage sections separate cleanly with `64px` vertical rhythm (`py-16`) anchored by subtle `1px` horizontal dividers. Multi-card grids scale cleanly from 1 column on mobile to 2 columns on homepage highlights and 3 columns on the full `/blog` archive (`32px` gap). Parallel facts (the three themes, the home stats) are not cards: they sit in a ruled 3-column list, each item under a `1px` top border with `20px` above its title.

## Elevation & Depth

Surfaces follow a **refined and restrained** tonal layering strategy: cards sit flush on translucent Slate Surface fills (`rgba(24, 24, 27, 0.5)` dark, `rgba(250, 250, 250, 0.5)` light) framed by `1px` borders rather than heavy drop shadows. Minimal shadow depth appears solely on primary CTAs, floating sticky navigation blur, and hovered article/podcast cards.

### Shadow Vocabulary
- **Primary CTA Glow** (`box-shadow: 0 10px 15px -3px rgba(6, 182, 212, 0.25)`): Grounds the primary Electric Cyan button in the hero and bilingual banner without visual bloat.
- **Card Hover Whisper** (`box-shadow: 0 20px 25px -5px rgba(6, 182, 212, 0.05)`): Paired with a cyan-tinted border transition (`rgba(6, 182, 212, 0.4)`) on interactive article and podcast cards.
- **Nav Frosted Glass** (`backdrop-filter: blur(12px)`): Keeps the sticky 64px header legible over scrolling articles without heavy elevation shadows.

### Named Rules
**The Quiet Rest Rule.** Cards and inputs carry almost zero shadow at rest; elevation and cyan border cues activate only on hover, focus, or primary action buttons.

## Shapes

Form language favors generous, modern curvature that scales proportionally with container size:
- **Buttons, active tabs & inline controls:** Soft curved corners (`12px` / `rounded-xl`).
- **Search inputs, filter bars & homepage cards:** Medium containers (`16px` / `rounded-2xl`).
- **Archive cards, sticky TOC panels & portrait frames:** Generous editorial shells (`24px` / `rounded-3xl`).
- **Language badges, topic filters & avatars:** Full pill capsules (`9999px` / `rounded-full`).

## Components

Components prioritize crisp scanability, unambiguous contrast, and tactile hover/focus feedback without decorative clutter.

### Buttons
- **Shape:** Soft curved rectangle (`12px` radius).
- **Primary:** Solid Electric Cyan (`#22d3ee`) fill with Obsidian Ink (`#09090b`) bold text (`700`) and `12px 24px` padding; paired with the Primary CTA Glow. One per viewport.
- **Hover / Press:** Fill lightens (`#67e8f9`). The `-2px` lift happens only for a fine pointer (`@media (hover: hover) and (pointer: fine)`), since touch fires false hovers. Every press scales to `0.97` over `160ms` on the strong ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`, token `--ease-out`). Reduced motion keeps the color change and drops both transforms.
- **Focus:** `2px` outline at `2px` offset, Electric Cyan Deep (`#0891b2`) in light mode and Electric Cyan (`#22d3ee`) in dark, on every focusable element.
- **Secondary:** Neutral surface fill with a `1px` border and light neutral text; border and fill darken one step on hover. Used where a page has no primary action of its own (the scanner teaser).
- **Quiet link:** The usual partner to a primary button: `14px` semibold neutral text with an underline at `4px` offset that darkens to full ink on hover. Never cyan.

### Chips
- **Style:** Pill (`9999px`) for `#topic` tags and the language badge; rounded-xl (`12px`) for segmented filter buttons (`All`, `Español`, `English`). Neutral surface tint, `1px` border, `12px` semibold text.
- **State:** The active chip inverts to solid ink (`#18181b` with white text in light mode, white with Obsidian Ink text in dark). The active segmented tab lifts to a white / Graphite Elevated pill with a small shadow. No cyan.
- **Post header:** At most three distinct tags next to the language badge, each linking to its `/topic/<tag>` page. Long-tail SEO tags stay in metadata, not in the header.

### Cards / Containers
- **Corner Style:** `16px` on article cards and callouts; `24px` on the author box and sticky TOC panel.
- **Background:** Semi-transparent Slate Surface (`rgba(24, 24, 27, 0.5)` dark / `rgba(250, 250, 250, 0.5)` light).
- **Shadow Strategy:** None at rest. Article cards darken their border one step and take a soft shadow on hover.
- **Border:** `1px solid` Graphite Elevated / Pebble Border (`0.8` opacity).
- **Internal Padding:** `24px` (`20px` inside article cards).
- **Article card:** Optional 16:9 banner (card-sized WebP from the image CDN, never the original upload), an optional badge, a `20px` title whose link covers the card, a one-line summary, and the date plus a video marker. A card with no date shows none rather than a placeholder.

### Inputs / Fields
- **Style:** Recessed Slate Surface (`16px` radius) with `1px` border, muted placeholder text, and leading Lucide search icon (`40px` left padding).
- **Focus:** Smooth `2px` cyan ring (`rgba(6, 182, 212, 0.4)`) and solid `#06b6d4` border shift.

### Navigation
- **Style:** Sticky `64px` full-bleed header with backdrop blur over an `80%` canvas fill and a `1px` hairline. A `36px` round avatar with a neutral hairline ring, then `14px` / `500` sentence-case links. Hover and the current page both go to full ink (`#09090b` light / `#ffffff` dark) with a faint neutral fill; nothing turns cyan.
- **Trabaja conmigo:** The one solid nav item, in ink (Slate Surface with white text in light mode, white with Obsidian Ink text in dark), so it never competes with the page's cyan action.
- **Mobile:** Hamburger below `768px` opens a full-width panel of stacked links ending in the solid "Trabaja conmigo" item.

### Callout
- **Role:** One quiet strip for the translation notice above paired posts, the archive banner and the scanner disclaimer. `16px` radius, `1px` border, neutral tint (an accent variant with a `30%` cyan border exists for rare promotional use). Text on the left; one quiet link on the right ("Read in English" / "Leer en español"), stacking below the text on mobile.

### Ruled List
- **Role:** Parallel facts that are not a sequence: the three home themes and the home stats. Columns sit under a `1px` top border (Pebble Border light / Graphite Elevated dark) with `20px` of padding above. Stats set their figures in `48px` / `900` with tabular numerals and a `16px` muted label that underlines on hover when it links out.

### Motion
- **The one authored moment:** On the home page the hero headline, paragraph, actions, credentials and portrait settle in once on load: from `14px` below, transparent and `4px` blurred to rest, over `700ms` on `--ease-out`, staggered `70ms`. Reduced motion swaps this for a `300ms` fade. No other section animates on entry or scroll.
- **Everything else:** State changes only: color transitions at `150ms`, button press feedback, card hover. No entrance animations on cards, sections or lists.

### Handwriting and character (#68, 2026-12-30)
- **Hand numbers:** `HandNumber.svelte`, Matías's brush digits from the Shorts as CSS masks (they take the text color). The part number of a series is the article header's one big element: `256px` on desktop, `80px` on phones. Smaller in the series list, the series page and the home reader. Zero is his letter O.
- **Marker stroke:** `.marker`, his underline, `48px` wide. It marks the current item in the article contents and the home reader.
- **llaves:** `Buddy.svelte`. Moods: `hola` at rest, `ok` with a hop when a signup works, `duda` on errors. No idle animation.
- **Article:** 48rem reading column, contents at the right with no box, quotes set large (`28px`, `600`) as the post's key idea. Signup after the first or second section, between two rules.
- **Home reader:** the latest four posts as tabs on a gray sheet (`zinc-100` / `zinc-900`), the text fading at the end.

## Do's and Don'ts

### Do:
- **Do** pair solid Electric Cyan (`#22d3ee`) fills with dark Obsidian Ink (`#09090b`) text to guarantee strong readability in both themes.
- **Do** keep navigation and footer seamless with the body canvas (`#09090b` dark / `#ffffff` light) using transparency and `1px` hairline borders.
- **Do** reserve `Fira Code` / `Anonymous Pro` exclusively for code blocks, inline code, and admin slug paths while keeping prose in `Poppins`.
- **Do** keep cards quiet at rest; hover darkens the border one neutral step.
- **Do** theme the browser surfaces from the palette: text selection in cyan at `28%`, caret and form accent in cyan, scrollbar in the neutral border tone.
- **Do** give every pressable element press feedback (`scale(0.97)`, `160ms`) and gate hover motion to fine pointers.

### Don't:
- **Don't** reintroduce the retired purple/eggplant (`#1D172E`) canvas or opaque gray header/footer bands.
- **Don't** stack decorative neon glows, competing multi-hue gradients, or purple accents outside Electric Cyan and Sky Blue.
- **Don't** render deprecated newsletter or sponsorship cards/widgets (`MicroBytes`, `Pricing`, `Sponsor`) inside pages or sidebars.
- **Don't** use gradient text liberally on section headings or prose; keep emphasis in weight, scale, and crisp foreground contrast.
- **Don't** put an uppercase or monospace label above a section heading (The No Eyebrow Rule).
- **Don't** number items that are not a sequence, or present parallel facts as a row of identical cards; use the Ruled List.
- **Don't** add entrance or scroll animations beyond the home hero's single moment.
- **Don't** use cyan for nav links, filters, badges, chips or secondary actions (The One Cyan Action Rule).
