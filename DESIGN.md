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
    textColor: "{colors.electric-cyan}"
    typography: "{typography.label}"
    rounded: "{rounded.xl}"
    padding: "8px 16px"
  chip-badge-lang:
    backgroundColor: "#083344"
    textColor: "#67e8f9"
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
- **Surgical cyan signal:** Electric Cyan and Sky Blue mark primary actions, active filters, links, and bilingual bridges without competing hues.
- **Unified chrome:** Navigation and footer merge into the page canvas via subtle transparency and hairline dividers rather than opaque gray bands.
- **Clean code-prose separation:** Poppins drives all UI and article prose while monospace faces stay reserved for code blocks, slugs, and technical metadata.

## Colors

A dark-first neutral foundation anchored by Obsidian Ink and Slate Surface, punctuated strictly by Electric Cyan and Sky Blue interactive signals and paired with a crisp Paper White light theme.

### Primary
- **Electric Cyan** (`#22d3ee`): Primary CTA fills (paired with Obsidian Ink text for high contrast), dark-mode prose links, inline code highlights, and active tab labels.
- **Electric Cyan Core** (`#06b6d4`): Focus rings, default prose accents, search border focus states, and interactive iconography.
- **Electric Cyan Deep** (`#0891b2`): Light-mode link text, badge text, and hover states where higher contrast against white is required.

### Secondary
- **Sky Signal** (`#38bdf8`) & **Sky Accent** (`#0ea5e9`): Audio/community indicators, podcast iconography, and smooth accent transitions alongside Electric Cyan.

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
- **Label** (`700`, `0.75rem` / `12px`, `0.05em` uppercase tracking): Language badges (`ES` / `EN`), status pills, and sticky table-of-contents headers.
- **Code** (`500`, `0.9rem`, `1.7` line-height, `-0.02em` tracking): Syntax-highlighted code blocks, inline code spans, and admin URL slug previews.

### Named Rules
**The Functional Monospace Rule.** Reserve `Fira Code` and `Anonymous Pro` strictly for code snippets, inline code, and literal URL slugs; keep article prose and interface controls in `Poppins`.

## Layout

Content lives inside a centered `1280px` (`max-w-7xl`) application shell with responsive horizontal gutters (`16px` mobile, `24px` tablet, `32px` desktop) and `32px` vertical main padding.

Long-form reading views (`/blog/[slug]`) narrow to a `1152px` (`max-w-6xl`) 12-column grid pairing an 8-column reading column with a sticky 4-column sidebar (`top: 96px`) housing the Table of Contents. Homepage sections separate cleanly with `64px` vertical rhythm (`py-16`) anchored by subtle `1px` horizontal dividers. Multi-card grids scale cleanly from 1 column on mobile to 2 columns on homepage highlights and 3 columns on the full `/blog` archive (`32px` gap).

## Elevation & Depth

Surfaces follow a **refined and restrained** tonal layering strategy: cards sit flush on translucent Slate Surface fills (`bg-zinc-900/50` dark, `bg-zinc-50/50` light) framed by `1px` borders rather than heavy drop shadows. Minimal shadow depth appears solely on primary CTAs, floating sticky navigation blur, and hovered article/podcast cards.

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
- **Primary:** Solid Electric Cyan (`#22d3ee`) fill with Obsidian Ink (`#09090b`) bold text (`700`) and `12px 24px` padding; paired with subtle cyan shadow.
- **Hover / Focus:** Shifts fill to lighter cyan (`#67e8f9`), lifts `-2px` (`translateY(-2px)`), and displays a `2px` Electric Cyan Core focus ring.
- **Secondary:** Slate Surface fill (`1px` border) with light neutral text, brightening its border toward cyan on hover.

### Chips
- **Style:** Pill (`9999px`) for `#topic` tags and `ES`/`EN` language badges; rounded-xl (`12px`) for segmented filter buttons (`All`, `Español`, `English`).
- **State:** Active topic chip switches to solid Electric Cyan fill with Obsidian Ink bold text; inactive chips use neutral surface tints with subtle borders.

### Cards / Containers
- **Corner Style:** `16px` on homepage showcase cards; `24px` on `/blog` index cards and sticky TOC containers.
- **Background:** Semi-transparent Slate Surface (`rgba(24, 24, 27, 0.5)` dark / `rgba(250, 250, 250, 0.5)` light).
- **Shadow Strategy:** Minimal rest shadow; transitions to cyan border tint and whisper shadow on hover.
- **Border:** `1px solid` Graphite Elevated / Pebble Border (`0.8` opacity).
- **Internal Padding:** `24px` (`32px` on desktop podcast cards).

### Inputs / Fields
- **Style:** Recessed Slate Surface (`16px` radius) with `1px` border, muted placeholder text, and leading Lucide search icon (`40px` left padding).
- **Focus:** Smooth `2px` cyan ring (`rgba(6, 182, 212, 0.4)`) and solid `#06b6d4` border shift.

### Navigation
- **Style:** Sticky `64px` full-bleed header with `12px` backdrop blur, circular `36px` avatar ringed in cyan, uppercase/clean sans nav links (`14px`, `500` weight) shifting to Electric Cyan on hover, integrated theme toggle, and hamburger drawer below `768px`.

### Bilingual Translation Banner
- **Role:** Signature editorial bridge appearing above bilingual paired articles (`/blog/[slug]`). Pairs a subtle cyan-tinted callout strip (`16px` radius, `1px` cyan border at `20%` opacity) with a globe icon, localized prompt, and high-contrast Electric Cyan `"Read in English"` / `"Leer en Español"` button.

## Do's and Don'ts

### Do:
- **Do** pair solid Electric Cyan (`#22d3ee`) fills with dark Obsidian Ink (`#09090b`) text to guarantee strong readability in both themes.
- **Do** keep navigation and footer seamless with the body canvas (`#09090b` dark / `#ffffff` light) using transparency and `1px` hairline borders.
- **Do** reserve `Fira Code` / `Anonymous Pro` exclusively for code blocks, inline code, and admin slug paths while keeping prose in `Poppins`.
- **Do** keep cards quiet at rest and reveal cyan borders only as interactive affordances on hover/focus.

### Don't:
- **Don't** reintroduce the retired purple/eggplant (`#1D172E`) canvas or opaque gray header/footer bands.
- **Don't** stack decorative neon glows, competing multi-hue gradients, or purple accents outside Electric Cyan and Sky Blue.
- **Don't** render deprecated newsletter or sponsorship cards/widgets (`MicroBytes`, `Pricing`, `Sponsor`) inside pages or sidebars.
- **Don't** use gradient text liberally on section headings or prose; keep emphasis in weight, scale, and crisp foreground contrast.
