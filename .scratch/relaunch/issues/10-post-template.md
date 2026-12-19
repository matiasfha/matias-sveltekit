# Post template: video, series, theme, CTAs, OG image
Type: task
Status: resolved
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

## Answer (2026-12-19)
- Video: "Mira la versión en video" label above the top embed.
- Series: `series` + `series_part` columns (migration `0003_post_series.sql`), "Serie"/"Parte" fields in the editor. Post shows "Serie: X · parte N de M" under the header and prev/next after the body (`SeriesNav`). Drafts in preview slot in by part number.
- Theme badge: done in 12 (header links to `/blog?tema=…`; related cards use theme badges + read time).
- End of post: newsletter → author → question block → one CTA by theme (`ai-native` → Trabaja conmigo, other themes → scanner, no theme/archive → none) → related.
- OG image: `/blog/[slug]/og.png` (satori + resvg-wasm, Poppins 900/600 bundled from Google Fonts, OFL). Label = series, theme, or "Archivo". Used for current posts and archived posts without a banner; archived posts with a banner keep it. Fonts/wasm embedded via a `?base64` Vite plugin (`vite.config.js`) so it works on Cloudflare too; the endpoint chunk is ~3.7 MB (check Worker size limits in 08).
- Buy Me a Coffee: removed from `PostLayout.svelte` (still compiled for old .svx files, whose URLs redirect). Deleted unused `writeToDevTo.ts` / `writeToHashnode.ts`. `[slug]/+page.svelte` (Sanity /about) still maps `buymeacoffee`; goes with issue 11.
- Not done: a place for shorts (needs a decision on format: list of URLs? vertical embeds?).
- Verified on dev with 2 posts as a series + 1 themed (reverted); OG PNG checked visually; `vite build` passes. Neon needs `pnpm db:migrate` for 0003.
