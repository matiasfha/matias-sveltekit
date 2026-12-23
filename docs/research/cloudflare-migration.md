# Vercel → Cloudflare Workers migration (issue #51)

Researched 2026-12-23 against `site-relaunch` @ 9fe2993. Primary sources only; every claim has a URL. The measurements come from a real `vite build` with `@sveltejs/adapter-cloudflare@7.2.10` plus `wrangler deploy --dry-run` and `wrangler check startup` (wrangler 4.176.2, Node 24), run in a scratch copy. The repo was not changed.

## Verdict

**Go. Nothing blocks the move.** The old blocker, the 3 MB Worker size limit, no longer exists. Since 2026-09-04 Cloudflare checks only uncompressed size, and the limit is 64 MiB on every plan. This app bundles to **18.3 MiB uncompressed / 4.6 MiB gzip**. Cold-start global scope takes about 225 ms locally, against a 1 s limit.

The real work is in three places:

1. **The database client.** The module-level postgres.js singleton in `src/lib/server/db/index.ts` cannot hold TCP connections across requests on Workers. Better Auth's module-level `auth` instance holds that client.
2. **Sentry.** `instrumentation.server.ts` calls `Sentry.init`, which is `undefined` in the Workers build. The hooks need `initCloudflareSentryHandle`.
3. **The ISR replacement.** There are 8 routes with `config.isr`. **Workers Cache** (launched July 2026) is the direct equivalent: it sits in front of the Worker, honours `Cache-Control` including `stale-while-revalidate`, and can purge by tag or path prefix from inside the Worker. The root layout's `Set-Cookie: lang=…` used to turn the cache off on every page. It is gone since #54.

**Plan choice:** use **Workers Paid ($5/mo)**, not Free. OG rendering measured 20 ms CPU warm and about 100 ms cold on an M-series Mac, above the Free plan's 10 ms per request. Both plans allow commercial use. Vercel Hobby does not.

## Pros and cons of moving

Compared with staying on Vercel. The sources are the findings below.

**Pros**
- **Commercial use is allowed.** Vercel Hobby is "personal or non-commercial use" only (Q8), and the site sells consulting and will sell products. Staying on Vercel legally means Vercel Pro (USD 20/month per seat). Cloudflare Workers Paid costs USD 5/month.
- **One provider.** DNS and email routing are already on Cloudflare (Q7). Hosting, DNS, certificates and cache move under one dashboard and one account.
- **Explicit caching with purge on publish.** Workers Cache honours `Cache-Control` and `stale-while-revalidate`, and can purge by tag (Q3). Today ISR waits up to 60–300 s after a publish. With purge, a new post shows up at once.
- **Room to grow on the same platform.** Cron Triggers could replace the GitHub Actions cron, and R2, KV and Queues are there if needed (Q9).
- **No size worries.** The 64 MiB limit is far above the 18.3 MiB bundle (Q2).

**Cons**
- **Migration work and risk.** Four code changes before the switch: the database driver (Q4), Sentry (Q5), the ISR replacement (Q3) and the Node-only admin code (Q9). Vercel needs none of them.
- **CPU limits.** The Free plan's 10 ms CPU is too little for OG images, so in practice it's Workers Paid (Q8). Vercel's serverless functions don't have a per-request CPU cap this tight.
- **Less tested ground.** adapter-cloudflare has to stay pinned at ^7 on Kit 2, Workers Cache is new (July 2026), and Cloudinary's SDK is untested on Workers (open risks 2, 6, 7).
- **Slower database queries.** With the Neon HTTP driver, each query is its own HTTP round trip (open risk 5).
- **The cache starts cold after each deploy**, so every deploy sends a burst of requests to Neon (open risk 2).
- **Two runtimes to test.** Local dev stays on Node, and Workers behaviour needs `wrangler dev` or a preview deploy (open risk 9).

**Bottom line:** the main reason to move is the license. The alternative is Vercel Pro at about 4× the price with no migration work. If USD 20/month is acceptable, staying on Vercel Pro is the lower-effort option. If not, Cloudflare Workers Paid is the cheapest commercial option, at the cost of about a day of migration work.

## Recommended plan

1. **Branch and adapter.** Add `@sveltejs/adapter-cloudflare@^7` (the `version-2` dist-tag; `latest` 10.x needs Kit 3) and `wrangler`. Remove `adapter-vercel`, `adapter-netlify`, `adapter-auto` and `netlify`. Delete `vercel.json`. Its only rewrite is `/buymeacoffee`, and no code references that path.
2. **`wrangler.jsonc`.** Set `main: .svelte-kit/cloudflare/_worker.js`, `assets: { binding: "ASSETS", directory: ".svelte-kit/cloudflare" }` and `compatibility_date` ≥ 2026-08-04, which turns `nodejs_compat` on by default. Add `routes: [{ pattern: "matiashernandez.dev", custom_domain: true }]` (and `www` if used), `cache: { enabled: true }` and `version_metadata` for Sentry releases.
3. **Database.** Switch production to the Neon serverless driver over HTTP (`@neondatabase/serverless` + `drizzle-orm/neon-http`). It is stateless (one fetch per query), so the module-level `db` and the Better Auth instance keep working. The app uses no `db.transaction()`. Keep PGlite for local dev and postgres.js for `scripts/`. The alternative is Hyperdrive + postgres.js with a client per request (see Q4).
4. **Sentry.** Move server init into `hooks.server.ts` as `sequence(initCloudflareSentryHandle({...}), sentryHandle(), appHandle)`. Delete `instrumentation.server.ts` or stop calling `Sentry.init` there, and stop reading `VERCEL_ENV`. Keep the Vite plugin for source maps.
5. **Caching (ISR replacement).** Remove the `config.isr` exports and set headers per route with `setHeaders`:
   - public pages: `public, max-age=0, s-maxage=60, stale-while-revalidate=…` plus `Cache-Tag: posts` or `post:<slug>`;
   - `/admin`, preview and auth: `private, no-store`.
   On publish, edit or delete in `/admin` and the publishing API, call `cache.purge({ tags: [...] })` from `cloudflare:workers`.
6. **Node-only code.**
   - `admin/export` `syncToDisk` uses `fs` → limit it to dev.
   - `admin/api/upload` uses the Cloudinary Node SDK `upload_stream` → replace it with a signed `fetch` to Cloudinary's upload REST endpoint, or test it under `nodejs_compat`.
   - The `node:crypto` (`createHash`, `timingSafeEqual`, `randomBytes`, `randomUUID`) and `Buffer` uses are covered by `nodejs_compat`.
7. **Secrets.** Copy every variable in `.env.example` with `wrangler secret put` or the dashboard. Set `BETTER_AUTH_URL` to the production origin. The GitHub OAuth callback stays the same if the domain stays the same.
8. **Preview.** `wrangler deploy` to `*.workers.dev`, or use a preview URL. Smoke-test home, a post, the OG image, `/admin` login, publishing API, upload, RSS and the sitemap. Check CPU per request with `wrangler tail` or Workers Logs. Workers Cache needs a real hostname to verify.
9. **Cutover.** The zone is already on Cloudflare: NS are `annabel`/`matt.ns.cloudflare.com` and MX is Cloudflare Email Routing. Delete the apex (and `www`) A/CNAME records that point at Vercel, then deploy with the custom-domain route. Cloudflare creates the record and certificate. Leave `go` CNAME → `cname.dub.co` DNS-only, and leave MX, SPF, DKIM and DMARC alone.
10. **CI and cleanup.** Deploy with Workers Builds (git integration) or a GitHub Action running `wrangler deploy`. Update the comments in `.env.example` and `vite.config.js` that say "Vercel". After about a week of no errors, remove the project from Vercel. Update the GitHub OAuth app only if the origin changes.

---

## Findings

### 1. Adapter, Workers vs Pages, wrangler config, nodejs_compat

- **Use Workers (static assets), not Pages.** Cloudflare's Pages landing page says: "For new static sites and full-stack applications, start with Cloudflare Workers." (https://developers.cloudflare.com/pages/). Features such as Workers Logs, Cron Triggers, Rate Limiting and the Vite plugin are Workers-only (https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/).
- **Kit 2 docs:** `adapter-cloudflare` targets Workers Static Assets and Pages. `adapter-cloudflare-workers` is deprecated. The wrangler config needs `main: ".svelte-kit/cloudflare/_worker.js"`, `assets: { binding: "ASSETS", directory: ".svelte-kit/cloudflare" }`, and `nodejs_als`, or `nodejs_compat`, which includes it. `platform.env`, `platform.ctx`, `platform.caches` and `platform.cf` are available (https://github.com/sveltejs/kit/blob/version-2/documentation/docs/25-build-and-deploy/60-adapter-cloudflare.md).
- **Version caveat.** svelte.dev now documents Kit 3: the adapter is configured in `vite.config`, uses `cloudflare.config.ts`, and reads `env` from `cloudflare:workers` (https://svelte.dev/docs/kit/adapter-cloudflare). This repo is on Kit 2.70.4. npm dist-tags: `@sveltejs/adapter-cloudflare` `latest` = 10.1.0 (peer `@sveltejs/kit ^3.4.0`), `version-2` = **7.2.10** (https://registry.npmjs.org/@sveltejs/adapter-cloudflare). Use 7.2.10. A Kit 3 upgrade is a separate task.
- **nodejs_compat:** it is on by default for `compatibility_date` ≥ 2026-08-04. For dates from 2024-09-23 to 2026-08-03 you add the flag. Unsupported APIs are polyfilled through unenv and may throw "not implemented" (https://developers.cloudflare.com/workers/runtime-apis/nodejs/).
- `_headers` and `_redirects` affect only static assets, not SvelteKit responses (Kit 2 doc above). Put headers and redirects in `handle` or in endpoints.

### 2. Worker size and the OG endpoint

**Limits now:** 64 MiB uncompressed on Free and Paid, with no compressed limit. "Only the uncompressed bundle size counts." Startup (global scope) must finish within 1 s (https://developers.cloudflare.com/workers/platform/limits/). The changelog says: "Previously, Cloudflare checked that compressed size and rejected deploys over 3 MB (Free) or 10 MB (Paid)", changed 2026-09-04 (https://developers.cloudflare.com/changelog/post/2026-09-04-increased-worker-size-limit/).

**Measured, this app:**

| Metric | Value |
|---|---|
| `wrangler deploy --dry-run` Total Upload | **18,340 KiB** (gzip 4,595 KiB). Over the old 3 MB Free limit, well under 64 MiB. |
| OG endpoint chunk `entries/endpoints/blog/_slug_/og.png/_server.ts.js` | 3.72 MB (resvg wasm + 2 Poppins TTFs as base64) |
| Other big contributors (source bytes) | satori 2.5 MB (includes yoga), 99 legacy `.svx` posts 1.7 MB, @sentry 2.4 MB, svelte 1.1 MB, zod 0.8 MB, pglite 0.7 MB, lodash 0.7 MB, Better Auth chunk 0.7 MB, cloudinary 0.5 MB, codemirror 0.6 MB |
| `wrangler check startup` | 225 ms local startup profile (limit 1 s; Cloudflare's CPU differs) |
| OG render, Node 24 on an M-series Mac | cold: wasm init 21 ms + satori 39 ms + resvg 47 ms; warm: satori 2–3 ms + resvg 18–19 ms per image |

No size work is needed. Optional trims: bundle PGlite only in dev (it is reached only through a dynamic import, but wrangler still bundles it), and drop the unused Sanity and Netlify deps.

**OG options if CPU (not size) is the problem** (see Q8):
- (a) Paid plan. The simplest option.
- (b) Cache the PNG at the edge (Workers Cache; the current `s-maxage=86400, stale-while-revalidate=604800` header already fits) so most requests never run the Worker.
- (c) Render at publish time in `/admin` or the publishing API and upload to Cloudinary or R2, then point `og:image` there.
- (d) Load the wasm and fonts from static assets via `read`/`ASSETS` instead of base64. This saves startup and size, not render CPU.

A separate OG Worker does not lower render CPU.

### 3. ISR replacement

**What the code uses:** only `config.isr.expiration`: 60 s on `/`, `/articles`, `/topic/[tag]`, `/blog`, `/blog/archivo`, `/blog/[slug]` and `/links`; 300 s on `/blog/serie/[slug]`. It uses no `bypassToken` or `allowQuery`, and no on-demand revalidation. Publishing waits up to 60 s for the cache to expire. Kit's Vercel docs: "Use ISR only on routes where every visitor should see the same content" (https://svelte.dev/docs/kit/adapter-vercel).

**Cloudflare equivalent: Workers Cache.**
- Enable it with `"cache": { "enabled": true }` in wrangler. It caches Worker responses in front of the Worker, follows RFC 9111 `Cache-Control`, and supports `stale-while-revalidate` (https://developers.cloudflare.com/workers/cache/).
- It is available "to every Worker on any plan" (https://blog.cloudflare.com/workers-cache/).
- Purge with `cache.purge({ tags | pathPrefixes | purgeEverything })` from `cloudflare:workers` or `ctx.cache`. It propagates globally. `invalidate()` marks entries stale instead (https://developers.cloudflare.com/workers/cache/purge/).
- The cache is partitioned by Worker version, so every deploy starts cold (same page).
- Use `Cache-Tag: post:<slug>,posts`. On publish or edit, purge `post:<slug>` and `posts` (lists, home, topic, RSS, sitemap).

Without Workers Cache there are two fallbacks:
- **The Cache API (`caches.default`).** It is per data center only, does **not** support `stale-while-revalidate`, and `cache.delete` is local (https://developers.cloudflare.com/workers/runtime-apis/cache/).
- **Zone purge.** Cloudflare says "not all cache purge endpoints function for purging assets stored by the Cache API". Only purge-everything is global for any method (https://developers.cloudflare.com/workers/reference/how-the-cache-works/).

Workers Cache is the better fit.

**Gotchas specific to this code:**
- **The lang cookie bypasses the cache.** `src/routes/+layout.server.ts` calls `cookies.set('lang', …)` whenever the cookie is missing. Workers Cache bypasses responses with `Set-Cookie` (https://developers.cloudflare.com/workers/cache/). Production already sends `set-cookie: lang=es` with `x-vercel-cache: STALE` (checked with `curl -I`). Cookies are not part of the cache key: "requests that differ only in headers outside the key, such as `Cookie`, return the same cached response" (https://developers.cloudflare.com/workers/cache/cache-keys/). So:
  - set the cookie client-side, or only when the user switches language;
  - keep the server-rendered HTML language-independent, or put the language in the URL.
  - This is already a latent bug on Vercel ISR, where the first visitor's language is cached for everyone.
- **Query strings are part of the default key**, with order mattering (cache-keys page). UTM-tagged links make separate entries. Changing the key needs a loopback entrypoint.
- **Requests with `Authorization` bypass the cache** (Workers Cache page). That suits the bearer-token publishing API. `/admin` uses cookies, so mark it `Cache-Control: private` explicitly.
- **Billing:** with caching on, static-asset requests are billed as Worker requests (blog post above; https://developers.cloudflare.com/workers/cache/). On Free they normally are "free and unlimited" (https://developers.cloudflare.com/workers/platform/pricing/). See risks.

### 4. Postgres from Workers

**Current code** (`src/lib/server/db/client.ts` and `index.ts`): `postgres(url, { prepare: false, max: 5 })`, created once at module scope (top-level `await`), on Neon's pooled URL. Better Auth (`src/lib/server/auth.ts`) wraps that `db` at module scope.

- **postgres.js does support Workers.** postgres 4.3.0 exports a `workerd` condition (`src/cf.js`) that uses `connect` from `cloudflare:sockets` with `starttls`, and throws on `sslnegotiation=direct` (source in `node_modules/postgres/src/cf.js`; https://github.com/porsager/postgres). It needs `nodejs_compat` (https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-drivers-and-libraries/postgres-js/).
- **A module-scope client cannot be reused across requests.** I/O objects "are tied to the specific request they were created in" (https://developers.cloudflare.com/workers/observability/errors/), and "Workers do not allow I/O from outside a request context" (https://developers.cloudflare.com/workers/runtime-apis/bindings/). Better Auth's Cloudflare guide says: "Workers don't allow I/O across requests, so an auth instance at module scope cannot hold a client that keeps connections open". Use a driver that queries over HTTP instead (https://better-auth.com/docs/guides/cloudflare).
- **Option A (recommended): Neon serverless driver, HTTP mode.** "Each query is sent as an HTTP fetch request", which is best for single queries and non-interactive transactions. Use WebSockets only for interactive transactions, and on Workers those "can't outlive a single request" (https://neon.com/docs/serverless/serverless-driver). Use the pooled connection string (https://neon.com/docs/guides/cloudflare-workers). The app calls no `.transaction()` (grep), so `drizzle-orm/neon-http` keeps the module-level `db` and `auth`, with the smallest diff.
- **Option B: Hyperdrive + postgres.js.**
  - Neon calls Hyperdrive "the recommended approach" for Workers, with native drivers (https://neon.com/docs/guides/cloudflare-workers).
  - Use the **direct** connection string, with pooling off (https://neon.com/docs/guides/cloudflare-hyperdrive).
  - postgres.js ≥ 3.4.5, `max: 5`, `fetch_types: false`. "Do not use `prepare: false` with Postgres.js", which contradicts the current code. Create the client per request: "creating a new client on each request is fast and recommended" (postgres-js Hyperdrive page above).
  - This means building `db` and `auth` per request, for example in `handle` from `platform.env.HYPERDRIVE` or `getRequestEvent()`, which touches every `import { db }` site. It gives lower latency and query caching.
  - For local dev, use `localConnectionString` with `sslmode=require`, and drop `channel_binding=require` for postgres.js 4 (Neon Hyperdrive guide).
- **Free-tier limits:**
  - Hyperdrive is "included in both the Free and Paid Workers plans", with 100,000 queries/day on Free (https://developers.cloudflare.com/hyperdrive/platform/pricing/).
  - Hyperdrive Free allows 10 configs and about 20 origin connections (https://developers.cloudflare.com/hyperdrive/platform/limits/).
  - Workers allow 6 simultaneous outgoing connections per request, and 50 subrequests per request on Free / 10,000 on Paid (https://developers.cloudflare.com/workers/platform/limits/). Neon HTTP queries are fetch subrequests, so a page doing more than 50 queries would fail on Free. Today pages do a few queries each, plus Better Auth's `getSession` on every uncached request.

### 5. Sentry

- The Sentry SvelteKit guide marks Cloudflare as needing extra setup (https://docs.sentry.io/platforms/javascript/guides/sveltekit/).
- The Cloudflare manual setup (https://docs.sentry.io/platforms/javascript/guides/sveltekit/manual-setup/cloudflare/):
  - Keep `@sentry/sveltekit`, and in Kit 2 keep `kit.experimental.instrumentation.server` and `tracing.server` (both already set).
  - Use `compatibility_date` ≥ 2026-08-04 (or add `nodejs_compat`), and an optional `version_metadata` binding `CF_VERSION_METADATA` for releases.
  - In `hooks.server.ts`: `handle = sequence(initCloudflareSentryHandle({ dsn, tracesSampleRate }), sentryHandle(), …)`, plus `handleError = handleErrorWithSentry()`.
  - The page does not mention `instrumentation.server.ts`.
  - Source maps: keep `sentrySvelteKit` before `sveltekit()` in Vite, with `SENTRY_AUTH_TOKEN` and friends at build time.
- **Measured:** the wrangler bundle warns `Import "init" will always be undefined because there is no matching export` in `@sentry/sveltekit` for `.svelte-kit/output/server/instrumentation.server.js`. The current `instrumentation.server.ts` (`Sentry.init` + `process.env.VERCEL_ENV`) therefore must change. `hooks.client.ts` does not change.

### 6. Plausible

No change is needed. The script is client-side in `src/app.html` (`https://plausible.io/js/pa-….js` + `plausible.init()`), and `src/lib/analytics.ts` only calls `window.plausible`. Optionally, proxy it through a Worker on your own domain to get past ad blockers; Plausible documents this as optional and the guide covers `pa-*.js` scripts (https://plausible.io/docs/proxy/guides/cloudflare). Update `/privacidad` only if the proxy is added.

### 7. DNS cutover

**Current state** (`dig`/`curl`, 2026-12-23):
- NS `annabel.ns.cloudflare.com` and `matt.ns.cloudflare.com`: the zone is **already on Cloudflare**.
- Apex A records resolve to Cloudflare IPs. Responses show `server: cloudflare`, `cf-cache-status: DYNAMIC` and `x-vercel-id`, so the site is proxied through Cloudflare to Vercel.
- MX `route{1,2,3}.mx.cloudflare.net` (Cloudflare Email Routing).
- `go` CNAME → `cname.dub.co`.

No nameserver change or DNSSEC dance is needed. The full-setup steps, including turning DNSSEC off before switching NS, only matter for a new zone (https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/).

**Workers Custom Domain:**
- It needs an active Cloudflare zone and is configured with `routes: [{ pattern, custom_domain: true }]`.
- It "cannot" attach to a hostname that already has a CNAME, so delete the Vercel CNAME/A for that hostname first.
- The certificate is issued automatically (https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- Expect a short gap between deleting the record and deploy, or set a temporary route.

**Records to leave alone:**
- MX and TXT (SPF, DKIM, DMARC, verification) are "always DNS-only" (https://developers.cloudflare.com/dns/proxy-status/). Email is unaffected.
- `go`: Dub's guide uses CNAME `go` → `cname.dub.co` (https://dub.co/help/article/how-to-add-custom-domain). Cloudflare lists SaaS-hosted websites among the records that should be DNS-only (proxy-status page). Keep it grey. Dub's separate Cloudflare guide URL returned 404, so check its current proxy state in the dashboard first.

### 8. Plans and commercial use

- **Vercel Hobby:** "You shall only use the Services under a Hobby plan for your personal or non-commercial use." (Terms §4, https://vercel.com/legal/terms). The site promotes paid work (`/trabaja-conmigo`) and ads (`ads.txt`). The Hobby plan page lists only usage limits (https://vercel.com/docs/plans/hobby).
- **Cloudflare:** the Self-Serve Subscription Agreement has **no** commercial-use restriction on Free Services. The one Free-specific ban is collecting card data on a property receiving Free Services (§2.2.1(h)). An updated version takes effect 2027-01-15 (https://www.cloudflare.com/terms/). The site takes no card data (Kit and Buy Me a Coffee are external).
- **Workers Free:**
  - 100,000 requests/day and **10 ms CPU per invocation**. Network wait does not count toward CPU time (https://developers.cloudflare.com/workers/platform/limits/, https://developers.cloudflare.com/workers/platform/pricing/).
  - Going over returns error 1102 "Worker exceeded its CPU time limit". After upgrading, you must **redeploy**, because the limit is fixed at upload (https://developers.cloudflare.com/workers/observability/errors/).
- **Workers Paid:** $5/mo, with 10M requests and 30M CPU-ms included, and up to 5 min CPU (default 30 s) per request (pricing page).
- **Does it fit 10 ms?**
  - OG rendering does not: about 20 ms warm and about 100 ms cold, measured locally.
  - SSR of mdsvex posts, plus Better Auth `getSession` on every request, plus Sentry tracing, is probably close to the limit. This is not measured on Cloudflare.
  - Edge caching means most hits never run the Worker, but cold cache, every deploy and every purge do. **Recommendation: Paid.**
  - Or start on Free with Workers Logs CPU metrics and move up if 1102s appear.

### 9. Other runtime incompatibilities in this code

| Location | Issue | Fix |
|---|---|---|
| `src/routes/admin/export/+page.server.ts` | `fs.mkdirSync/existsSync/writeFileSync` + `path.resolve('src/routes/blog/post')`: writes into the repo, so it only makes sense locally. Kit: "You can't use `fs` in Cloudflare Workers." (Kit 2 adapter doc above) | Guard the action with `dev`, or remove it |
| `src/routes/admin/api/upload/+server.ts` | Cloudinary Node SDK `upload_stream` (Node streams + `https.request`). `node:http` client works only as a fetch wrapper, `Agent` is a stub, and some options and events are unsupported (https://developers.cloudflare.com/workers/runtime-apis/nodejs/http/) | Test under `nodejs_compat`. Safer: POST multipart to Cloudinary's upload REST endpoint with a SHA-1 signature from `crypto.subtle` |
| `src/lib/server/db/*` | module-level TCP client (Q4) | Neon HTTP, or a per-request Hyperdrive client |
| `src/lib/server/auth.ts` | Better Auth needs AsyncLocalStorage (`nodejs_compat`). A module-scope instance cannot hold a TCP client (https://better-auth.com/docs/guides/cloudflare). It reads `$env/dynamic/private` at import time, which should be fine because Kit sets env before importing hooks. | Comes with the Q4 fix. Verify in `wrangler dev` |
| `src/instrumentation.server.ts` | `Sentry.init` undefined in the Workers bundle; `process.env.VERCEL_ENV` | Q5 |
| `node:crypto` (publishApi, articleForm, admin/new, admin/api/articles), `Buffer` (lib/api/github.ts, upload) | Supported under `nodejs_compat` (crypto, buffer: "fully supported", https://developers.cloudflare.com/workers/runtime-apis/nodejs/) | None |
| OG `render.ts` | satori + resvg-wasm from base64; wasm init at runtime works on workerd (the build passed and the file comment says so) | CPU only (Q2, Q8) |
| `import.meta.glob` in `lib/api/getPosts.ts` | Resolved at build time | None |
| `vercel.json` rewrite `/buymeacoffee` → BMC CDN | Vercel-only; nothing in `src` references it | Drop it, or add a `handle` redirect |
| `package.json` `engines.node: 24.x`, `prebuild` script | Vercel-specific build behaviour | Adjust for Workers Builds |
| `.github/workflows/weekly-newsletter.yml` | Calls `https://matiashernandez.dev/admin/api/newsletter/weekly` with a bearer token. Host-agnostic; `Authorization` bypasses the cache | None. Optionally replace the GH cron with a Workers Cron Trigger |

---

## Open risks

1. **Workers Cache on the Free plan:** with caching on, static-asset requests are billed as Worker requests. The docs do not say whether they count toward the 100k/day Free cap. Another reason to go Paid.
2. **Workers Cache is new** (July 2026). Every deploy and version starts cold (partitioned by version) unless `cross_version_cache` is set. The purge rate limit is always the Free tier's (purge page). Expect an origin-load spike after each deploy, which hits Neon.
3. **Language handling vs shared cache:** resolved in #54. The `lang` cookie is gone and the site is Spanish-only.
4. **CPU on Cloudflare hardware is unmeasured.** The OG and SSR numbers are local. Validate with Workers Logs on a preview deploy.
5. **Neon HTTP driver latency:** each query is its own HTTP round trip, and pages with several sequential queries pay for that. Hyperdrive (Option B) is faster but costs a per-request refactor.
6. **Cloudinary SDK under nodejs_compat is untested.** Plan for the REST rewrite.
7. **Kit 2 vs Kit 3:** current svelte.dev docs and adapter `latest` target Kit 3. Pin adapter `^7` and read the `version-2` docs until a Kit 3 upgrade.
8. **Dub on `go`:** Dub's Cloudflare-specific guide 404'd. Confirm the current proxy setting is grey before touching DNS.
9. **Local dev:** `vite dev` stays on Node (PGlite). `wrangler dev` or `vite preview` with the adapter's `platformProxy` is needed to test Workers behaviour.
