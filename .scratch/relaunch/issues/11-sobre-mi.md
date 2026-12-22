# Rewrite "Sobre mí" in Spanish
Type: task
Status: resolved
Owner: Matías writes, Claude builds
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Sobre mí)

Today /about comes from Sanity via `[slug]`. Move it into the repo (or DB) as a Spanish page:
1. One line: who you are, who you help.  2. Short story (17 years, remote with US teams, egghead, Escuela Frontend, podcasts).
3. Why AI-native engineering now, in your words.  4. Proof: scanner, content, courses, talks; testimonials later.
5. Two CTAs: newsletter and Trabaja conmigo.
- Remove "Book a Call" → Buy Me a Coffee. Decide whether to name current employer. Keep the photo.

## From kentcdodds.com review (2026-12-18)
- Origin story, values (3), then a plain credentials list (egghead, Escuela Frontend, Café con Tech, talks). Testimonials on a separate section/page later.

## Plan update (2026-12-18)
The site improvement plan now has ready-to-use "Experiencia" and "Enseñanza" sections (Mozio, Modus Create, Clevertech, Gun.io, WillDom, Toptal, Flexiana, g2i). Matías to confirm roles and Clevertech's current name before publishing.

## Progress (2026-12-22)
Built `/sobre-mi` (Spanish, in the repo, no Sanity): one line, short story (from the old page), Experiencia (plan copy), "Por qué IA, y por qué ahora" (draft), Enseñanza, Lo que estoy construyendo, Reconocimientos 2020, newsletter (tag `about`), quiet Trabaja conmigo link. `/about` → 301 `/sobre-mi`; nav, footer, sitemap updated. Buy Me a Coffee and the English company list are gone.
Matías before launch: confirm the role lines (Clevertech sub-team, Gun.io/WillDom, Toptal/Flexiana/g2i), Clevertech's current name, and rewrite "Por qué IA, y por qué ahora" in your own words. Current employer is not named.

## Answer
Companies listed separately; Clevertech → Lumenalta (also in the credentials strip). Recognitions: only current ones kept (egghead instructor, freeCodeCamp author, under Enseñanza); Auth0 and Cloudinary dropped. "Por qué IA" copy review → GitHub #45.
