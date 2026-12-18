# Newsletter: Kit, tags, placements, welcome email
Type: task
Status: open
Blocked by: 16
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Newsletter, Newsletter copy)

Code exists (`web/src/lib/server/kit.ts`, form action; hidden until `KIT_API_KEY` + `KIT_FORM_ID` set). Missing:
- Double opt-in + Spanish welcome email in Kit (who you are, what arrives weekly, best recent post, reply prompt "¿Qué te gustaría que cubra?").
- Tag subscribers by placement: `home`, `post`, `scanner-waitlist`, `product-waitlist`, `about` (today only the referrer URL is stored).
- Consent line under every form linking to /privacidad.
- Placements: home (after the three themes), end of every post, scanner (waitlist), footer (compact one-line).
- Signup copy: one promise (what and how often), one field, consent.
Done when: a test signup from each placement reaches Kit with the right tag and gets the welcome email.
