# Products: template, Cursos y talleres, waitlists, checkout
Type: task
Status: resolved
Source: Site improvement plan (Product pages and checkout, Cursos y talleres).

- Product data (kit, workshop, course, cohort): outcome, contents, for/not for, individual + team price, FAQ, checkout URL.
- /cursos ("Cursos y talleres"): product cards first, past courses as credentials. /courses redirects.
- /cursos/[slug] template; waitlist mode (signup tagged by product) while no checkout URL.
- /gracias thank-you page.
- Checkout: merchant of record not chosen yet; a checkout URL per product switches the page from waitlist to buy.

## Answer
`$lib/products.ts`: kit (USD 19, Ene 2027), taller (49, May), curso (79, Jun), cohorte (249, Oct). Copy drafted from the plans: Matías to review. Team option = "Para tu equipo, más de 5 personas → Escríbeme" (no invented team price). /cursos = product cards + past courses; /courses 301 → /cursos. /cursos/[slug] template (outcome, lo que podrás hacer, qué incluye, para quién, price block, FAQ); waitlist block tagged kit/workshop/course/cohort-waitlist until `checkoutUrl` is set. /gracias?producto=slug (noindex): access note, newsletter, next product. Plausible `Checkout` event on buy clicks (`$lib/analytics`). Open: pick merchant of record, paste checkout URLs, set its success URL to /gracias?producto=<slug>, and tag buyers in Kit (webhook, once the provider is chosen).

## Update (2026-12-22)
Not selling yet: `PRODUCTS_LIVE = false` in `$lib/products.ts` hides product pages (404), the home product block, team licenses on /trabaja-conmigo, /gracias and sitemap entries; nav says "Cursos". Flip it to true when the first checkout URL exists.

## Moved
Tracked in GitHub issue #48 (2026-12-22).
