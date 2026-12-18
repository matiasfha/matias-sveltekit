# Post template: video, series, theme, CTAs, OG image
Type: task
Status: open
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Post template)

Done: YouTube embed at top from `youtubeUrl`. Missing:
- Label "Mira la versión en video" and a place for shorts.
- `series` + part fields ("Serie: Ley 21.719 · parte 2 de 6") with prev/next links.
- Theme badge (one of the three themes) — needs a `theme` field.
- End of post: newsletter signup, then one related CTA (scanner, or Trabaja conmigo for team posts).
- Per-post Open Graph image generated on the server.
- Remove leftover Buy Me a Coffee in `web/src/components/PostLayout.svelte` and `components/mdx/BuymeaCoffee.svelte` usage if unused.

## From kentcdodds.com review (2026-12-18)
End-of-post order: author box (exists) → "¿Tienes una pregunta sobre este artículo?" → booking / email → one course or scanner card → 3 related posts (exists). Max two CTAs in view.
Done (2026-12-18): question block after author box ("Escríbeme →" mailto with article title + "Agenda una revisión"). Course/scanner card still needs the `theme` field.
