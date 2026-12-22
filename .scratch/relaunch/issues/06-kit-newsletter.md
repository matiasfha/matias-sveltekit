# Newsletter: Kit, tags, placements, welcome email
Type: task
Status: moved
Blocked by: 16
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Newsletter, Newsletter copy)

Code exists (`web/src/lib/server/kit.ts`, form action; hidden until `KIT_API_KEY` + `KIT_FORM_ID` set). Missing:
- Double opt-in + Spanish welcome email in Kit (who you are, what arrives weekly, best recent post, reply prompt "¿Qué te gustaría que cubra?").
- Tag subscribers by placement: `home`, `post`, `scanner-waitlist`, `product-waitlist`, `about` (today only the referrer URL is stored).
- Consent line under every form linking to /privacidad.
- Placements: home (after the three themes), end of every post, scanner (waitlist), footer (compact one-line).
- Signup copy: one promise (what and how often), one field, consent.
Done when: a test signup from each placement reaches Kit with the right tag and gets the welcome email.

## Progress (2026-12-20)
Code done:
- Every form sends a placement tag (`$lib/newsletter.ts` SIGNUP_TAGS): hero + box after themes = `home`, post end = `post`, /blog = `blog`, footer = `footer`, /newsletter = `newsletter`, scanner = `scanner-waitlist`. `about` and `product-waitlist` ready for 11 and 15.
- `subscribe()` finds or creates the Kit tag by name (cached), then tags by email. A tag failure is logged, signup still succeeds.
- Consent line in every form (issue 16). Home empty-state box removed (would sit next to the new box).
- Checked with a fake Kit API (create tag on first use, cache reuse) and in dev (each page renders the right tag).
Left for Matías in Kit: API key + form id in Vercel, double opt-in on the form, Spanish welcome email. Then one test signup per placement to close.

## Moved
Tracked in GitHub issue #46 (2026-12-22).
