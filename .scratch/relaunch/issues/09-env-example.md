# .env.example + setup checklist
Type: task
Status: resolved

Document every env var (purpose, where to get it, which environments) in `web/.env.example` and a short setup section in README. Replaces IaC.

## Answer
`web/.env.example` lists every variable the code reads (purpose, where to get it, P/V/L). README has a Setup section + production checklist. `.env.example` un-ignored in both .gitignore files. Removed unused `writeToMedium.ts`, `getYoutubeChannel.ts` and dead `VITE_*` types. Local env files also hold names nothing reads anymore (CONVERT_KIT_*, CHATBOT_*, OPENAI_API_KEY, SANITY_AUTHORIZED_HEADER*, VITE_DEVTO/HASHNODE/MEDIUM, YOUTUBE_API_KEY, HCAPTCHA_SECRETKEY): safe to delete from Vercel. Note: AMA reads `VITE_HCAPTCHA_SITEKEY`, local file has `VITE_HCAPTCHA_SITE_KEY`; issue 11 decides whether AMA stays.
