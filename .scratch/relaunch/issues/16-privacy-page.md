# Privacy page (/privacidad)
Type: task
Status: resolved
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Privacy page)

Short, Spanish: what is collected (email, cookieless analytics), why, providers (Kit, analytics, Sentry, Vercel/Cloudflare), how to unsubscribe or request deletion. Link from footer and every consent line.

## Answer
`/privacidad` (Spanish): email via Kit + signup page, cookieless visits (Plausible, already in app.html), Sentry errors, `lang` cookie + theme in localStorage, Vercel logs, YouTube via youtube-nocookie. Rights + deletion by email within 30 days, citing Ley 21.719. Footer link, sitemap entry. Consent line lives in `NewsletterForm` so every placement gets it (merged with the old "Sin spam" line). If 14 swaps Plausible, update the provider list. Add the booking provider when 03 lands.
