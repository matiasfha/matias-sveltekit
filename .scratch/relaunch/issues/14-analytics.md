# Privacy-friendly analytics with 3 goals
Type: task
Status: moved
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Analytics)

- Cookieless tool on a free tier (Umami Cloud, or Cloudflare Web Analytics if moving to Cloudflare — see 08).
- Goals: newsletter signup (by tag), scanner page → GitHub click, completed booking.

## Progress (2026-12-22)
Plausible stays (cookieless, already in app.html; queue stub added). Events sent: `Signup` (prop `tag`), `Checkout` (prop `product`), `Booking click` (prop `page`), `Scanner GitHub` — in `$lib/analytics`.
Left for Matías: in Plausible → Site settings → Goals, add those 4 custom-event goals (and enable the `tag`/`product` props). Completed purchase and completed booking need the merchant-of-record and booking provider (20, 03).

## Moved
Tracked in GitHub issue #47 (2026-12-22).
