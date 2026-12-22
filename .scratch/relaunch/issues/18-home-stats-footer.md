# Home stats block + footer columns
Type: task
Status: resolved
Source: kentcdodds.com review (2026-12-18)

- Home: stats block as social proof from real numbers (published articles from DB, egghead lessons, Café con Tech episodes). Only numbers we can back.
- Footer: columns Contacto (email, agenda), Contenido (blog, cursos, podcast, escáner), Sitio (sobre mí, uses, privacidad, RSS) + social icons + compact newsletter.

## Done (2026-12-18)
- `StatsSection` on home (before Trabaja conmigo teaser): public article count + articles with video from DB. Stats with 0/null are hidden.
- Footer already had columns (Explora / Trabajo / Conecta + compact newsletter): no change.

## For Matías
- Filled: 62 egghead lessons (egghead API), 72 Café con Tech episodes (RSS). Re-check if numbers change.
- Code review fixes (2026-12-18): article count groups translations (87, not 97); video count ignores empty `youtube_url`; stats load in their own try so a failure doesn't blank the home.

## Answer
Re-checked 2026-12-22: egghead API still 62 published lessons; Café con Tech is archived, so 72 episodes stays. Footer columns already in place.
