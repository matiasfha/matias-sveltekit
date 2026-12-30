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

<!-- impeccable:design-map -->
Name: Matías Hernández — The Precision Studio
Colors: primary: electric-cyan #22d3ee; secondary: sky-signal #38bdf8; neutral: obsidian-ink #09090b; primary: electric-cyan-core #06b6d4; primary: electric-cyan-deep #0891b2 (+8 more in the sidecar)
Fonts: Poppins (display, headline, title, body, label); Fira Code (code)
Spacing: xs 4px, sm 8px, md 16px, lg 24px, xl 32px, 2xl 48px, section 64px
Radius: xl 12px, 2xl 16px, 3xl 24px, full 9999px
North Star: "The Precision Studio"
Rules:
- The Unified Canvas Rule. Top navigation and footer must inherit the page canvas (`#09090b` dark / `#ffffff` light) using transparency or glass blur plus subtle borders; never reintroduce detached opaque gray bars or the retired purple `#1D172E` wash.
- The Cyan Discipline Rule. Restrict brand color expression to Electric Cyan and Sky Blue; do not introduce competing violet, neon-pink, or multi-hue gradients.
- The One Cyan Action Rule. In any viewport, the only cyan button is the page's primary action. Handwriting and the character may be cyan: they are never clickable on their own.
- The Functional Monospace Rule. Reserve `Fira Code` and `Anonymous Pro` strictly for code snippets, inline code, and literal URL slugs; keep article prose, labels, step numbers and interface controls in `Poppins`.
- The Handwriting Rule. Matías's own brush numbers and marker stroke (`web/static/hand`, `HandNumber.svelte`, `.marker`) are the site's signature. Use them only for real positions (parts of a series) and for the current item of a list, in ink, gray or cyan. Never for headings or decoration, and always next to real text.
- The One Buddy Rule. `llaves` (`Buddy.svelte`), the character of the Shorts, appears at most once per screen, and only where it reacts (signup, error page) or stands for an agent (skills).
- (+3 more)
Elevation:
- Primary CTA Glow: 0 10px 15px -3px rgba(6, 182, 212, 0.25)
- Card Hover Whisper: 0 20px 25px -5px rgba(6, 182, 212, 0.05)
- Nav Frosted Glass: backdrop-filter: blur(12px)
Don't:
- Don't reintroduce the retired purple/eggplant (`#1D172E`) canvas or opaque gray header/footer bands.
- Don't stack decorative neon glows, competing multi-hue gradients, or purple accents outside Electric Cyan and Sky Blue.
- Don't render deprecated newsletter or sponsorship cards/widgets (`MicroBytes`, `Pricing`, `Sponsor`) inside pages or sidebars.
- Don't use gradient text liberally on section headings or prose; keep emphasis in weight, scale, and crisp foreground contrast.
- Don't put an uppercase or monospace label above a section heading (The No Eyebrow Rule).
- Don't number items that are not a sequence, or present parallel facts as a row of identical cards; use the Ruled List.
- Don't add entrance or scroll animations beyond the home hero's single moment.
- Don't box article content: header, contents, series and related posts are text and rules, not cards.
- Don't use cyan for nav links, filters, badges, chips or secondary actions (The One Cyan Action Rule).
Full: .impeccable/design-full.md (read a section when you need its detail)
