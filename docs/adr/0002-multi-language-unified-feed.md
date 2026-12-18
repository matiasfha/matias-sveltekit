# 2. Multi-Language Content Strategy: Unified Feed

Date: 2026-11-17

## Status
Accepted

## Context
Maintaining strict parallel localized sub-sites (`/en/...` and `/es/...`) adds friction and divides content into silos, making navigation clunky for audiences who consume both languages.

## Decision
1. Articles can be written in either Spanish (`es`) or English (`en`).
2. The main blog index displays a unified chronological feed with quick filter pills: `[ All ] [ 🇪🇸 Español ] [ 🇬🇧 English ]`.
3. Each article card displays a language badge (`ES` / `EN`).
4. If a Spanish and English version of the same article exist, they are linked via `translation_id`, and a banner is displayed at the top of the article: "Also available in English →" or "También disponible en español →".

## Consequences
- Readers can easily discover all content regardless of language or filter to their preferred language.
- Slugs remain clean and descriptive.
