# Context kit checkout + scanner scope for Chilean stacks

Researched 2026-12-28. Primary sources: vendor docs and pricing pages, the Get on Board public API, the Stack Overflow survey raw data, framework docs. Every claim has a URL. Most vendor pages show no date apart from a "©2026" footer, so "current" below means "live on 2026-12-28". Nothing in the app was changed.

## Verdict

**A. Sell the USD 19 kit on Polar.sh. Use the overlay checkout plus one SvelteKit webhook route that tags the buyer in Kit.**

- **Rule out Stripe-based options.** Stripe isn't available to Chilean businesses (https://stripe.com/global). That rules out Stripe Payment Links, Stripe Managed Payments (CL isn't a supported business location, https://docs.stripe.com/payments/managed-payments/eligibility), and Kit Commerce (Stripe only, 39 seller countries, none in LatAm, https://help.kit.com/en/articles/4199324-sell-digital-products-with-kit-overview-and-faqs).
- **Lemon Squeezy is out.** It takes no new sign-ups and shuts down on 31 Mar 2027 (https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy).
- **Polar** is a merchant of record (MoR). It pays out to Chile through Stripe Connect Express (https://polar.sh/docs/merchant-of-record/supported-countries). Its fees are about half of Gumroad's. It ships an overlay embed, a file-download benefit, a private-GitHub-repo benefit and `order.paid` webhooks.
- **Fallback: Gumroad.** It costs more (10% + 50¢), but it pays out in CLP to a Chilean bank and has a native Kit integration.
- **Hotmart** only makes sense if LatAm local payment methods (Sencillito, Servipag, MACH) turn out to matter more than fees.

**B. Don't add more ORM parsers. Reframe the scanner around schema dumps.** The CLI reads `pg_dump --schema-only` / `mysqldump --no-data` / SQL Server scripts, plus four single-file schema artifacts (Rails `schema.rb`, EF Core `*ModelSnapshot.cs`, Laravel `database/schema/*.sql`, Flyway/Liquibase migrations). Prisma/Drizzle stay. The agent skill covers the long tail: Mongo, JPA entities without migrations, Django models. This keeps the CLI's selling points: deterministic, offline, no DB connection and no LLM. It also covers Java/.NET/PHP/Ruby/Python shops. Today's Prisma + SQL + package.json scope reaches almost none of the Chilean job market (Prisma shows up in 1 of 155 Chilean dev jobs, B1).

---

## A. Context engineering kit (USD 19)

### A1. Comparable paid kits

Prices were read from the live Gumroad product HTML on 2026-12-28. None show sales counts, so demand can't be verified.

| Product | Price | Contents (seller's description) | Sold via |
|---|---|---|---|
| Claude Code Project Memory Kit (https://7124296224445.gumroad.com/l/chiron-seed) | $29 | 4 skills, install script, CLAUDE.md template for persistent project notes | Gumroad |
| CLAUDE.md Starter Pack, 25 templates (https://alfredolance.gumroad.com/l/uxwvom) | $47 (shows $100 struck through) | 25 per-stack CLAUDE.md templates + customization guide. Free sample marketed on DEV (https://dev.to/alfredolab/i-made-25-claudemd-templates-so-you-dont-have-to-free-ones-included-12k3) | Gumroad |
| The Claude Code Toolkit (https://alfiestips.gumroad.com/l/xydfaa) | $9.99 | 15 CLAUDE.md templates + prompts + skills, as a PDF | Gumroad |
| Cursor Rules Mega Pack (https://retrieverdev.gumroad.com/l/cursor-rules-mega-pack) | $19 (page also shows $9) | 30+ `.mdc` rules + 5 `.cursorrules` configs | Gumroad |
| ClaudeKit (https://docs.claudekit.cc/docs/support/faq) | $99 one-time | 14 agents, 30+ commands, 45 skills, installed with `npm i -g @claudekit/cli`, 30-day refund | Own site. A look-alike, getclaudekit.com, now 301-redirects to claude.com |

**Takeaways.**
- Prices sit between USD 9 and 47 for template packs, with about USD 99 for full agent kits. USD 19 is mid-market.
- The common shape is a Gumroad page with a free GitHub/DEV sample that leads to the paid file.
- All of them are English-only. The Spanish free pack recommended in `build-in-public-product.md` is the same "free sample leads to paid" funnel.

### A2. Checkout options for a Chilean seller

Fee examples use a USD 19 sale with a non-US card.

| | MoR (handles VAT/sales tax) | Fees, USD 19 sale | Payout to Chile | LatAm local methods | Delivery | Embed | Webhook / Kit | Status |
|---|---|---|---|---|---|---|---|---|
| **Polar.sh** | Yes | 5% + 50¢, +1.5% non-US cards ≈ **$1.74 (9%)** (https://polar.sh/docs/merchant-of-record/fees). Payout fees: 0.25% + 25¢, 0–1.25% cross-border, $2 if no payout in the last 30 days. CLP minimum $40 (https://polar.sh/docs/features/finance/payouts) | Yes, via Stripe Connect Express. "You don't need Stripe Payments to be available in your country" (https://polar.sh/docs/merchant-of-record/supported-countries) | No. Cards, Apple/Google Pay, Link, plus EU/Asian methods; Polar picks them per checkout (https://polar.sh/docs/features/checkout/payment-methods). No PayPal | File downloads with signed, expiring links (https://polar.sh/docs/features/benefits/file-downloads). **Private GitHub repo invite** (org repos only, Read role) (https://polar.sh/docs/features/benefits/github-access) | Overlay (`data-polar-checkout` + script, or `@polar-sh/checkout`) or hosted link (https://polar.sh/docs/features/checkout/embed) | `order.paid` / `order.refunded` (https://polar.sh/docs/integrate/webhooks/events). Kit lists a third-party "Checkout Sync by Tofu Labs" app for Polar (https://kit.com/integrations) | Active. Acceptable-use policy allows "Templates, eBooks, PDFs, code"; eBooks get "closer review" (https://polar.sh/docs/merchant-of-record/acceptable-use) |
| **Gumroad** | Yes, "Gumroad handles ALL your tax obligations" since 1 Jan 2025 (https://gumroad.com/pricing) | 10% + 50¢ ≈ **$2.40 (13%)**. 30% on Discover sales | **Chile bank payouts in CLP** (the page lists both a 23,000 and a 90,000 CLP minimum), or PayPal. No Payoneer/Wise (https://gumroad.com/help/article/13-getting-paid) | No | File or link | Overlay/embed via gumroad.js (https://gumroad.com/help/article/44-build-gumroad-into-your-website) | Ping POST per sale (https://gumroad.com/ping). **Native Kit integration** sends purchases to Kit (https://help.kit.com/en/articles/2502599-gumroad-integration) | Active |
| **Hotmart** | Not stated on the pricing page | 9.9% + €1 (or €0.50; the page shows both) ≈ **$2.4–3.0** (https://hotmart.com/es/precios). International withdrawal minimum $50; automatic monthly transfer with no fee from $100 (https://help.hotmart.com/es/article/208298448/-cuales-son-las-tarifas-cobradas-por-hotmart-, https://help.hotmart.com/es/article/22224013803149/como-funciona-la-transferencia-automatica-de-comisiones) | Bank, no Chile-specific page found | **Yes: Sencillito, Servipag, MACH** in Chile, plus installments (https://help.hotmart.com/es/article/25648853025037) | Built for courses (members area) | Hosted checkout | Has webhooks; not checked in depth | Active, Spanish/Portuguese-native |
| **Paddle** | Yes (https://www.paddle.com/pricing) | 5% + 50¢ ≈ $1.45, but "under 10$ … contact us" | Pays out "anywhere… except sanctioned countries", no CLP (https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle) | No | Own fulfilment | Overlay (Paddle.js) | Webhooks | Built for SaaS. Domain review asks if you're the "original creator" of ebooks/templates (https://www.paddle.com/help/start/account-verification/what-is-domain-verification). Risky approval for a USD 19 kit |
| **Payhip** | **No** (Payhip's own comparison lists it as "Not a Merchant of Record", https://payhip.com/blog/lemon-squeezy-alternatives/), but it collects EU/UK VAT and US/CA sales tax (https://payhip.com/pricing) | Free plan 5% + PayPal fees | Through **your own** PayPal or Stripe; Stripe isn't available in CL, so PayPal only (https://help.payhip.com/article/65-how-do-i-get-paid) | No | Files | Embed buttons | Native Kit integration (https://help.payhip.com/article/285-convertkit) | Active |
| **Lemon Squeezy** | Yes | 5% + 50¢ (https://www.lemonsqueezy.com/pricing) | Chile bank payouts were supported (https://docs.lemonsqueezy.com/help/getting-started/supported-countries) | — | — | — | — | **Closed to sign-ups; shuts down 31 Mar 2027.** Migration tooling opened 2 Dec 2026, and Lemon Squeezy points sellers to Stripe Managed Payments (https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) |
| **Stripe Payment Links** | No | Standard Stripe | **Stripe not available in Chile** (https://stripe.com/global) | — | — | — | — | Not an option |
| **Stripe Managed Payments** | Yes, +3.5% on top of Stripe fees (https://stripe.com/managed-payments) | — | **CL isn't a supported business location** (https://docs.stripe.com/payments/managed-payments/eligibility) | — | Checkout / Payment Links only (https://docs.stripe.com/payments/managed-payments) | — | — | Not an option |
| **Kit Commerce** | No. Collects "VAT only" | 3.5% + 30¢ | **Seller must be in one of 39 countries; no LatAm**, and only through Stripe (https://help.kit.com/en/articles/4199324-sell-digital-products-with-kit-overview-and-faqs) | No | Download link that "works multiple times and for anyone who has it" | Product link / landing page | Purchase shows on the subscriber profile | **Works on the free plan** ("available on every plan, including the Free plan"; https://kit.com/pricing), **but not for a Chilean seller** |

### A3. Recommendation: Polar, overlay + webhook

Why Polar:
- It's the lowest-fee MoR that pays out to Chile.
- The GitHub-repo benefit fits a kit that will get updates: buyers get read access to `matiasfha/kit-contexto` and pull new versions. A ZIP file benefit goes alongside for buyers who don't use GitHub.

Drop-in path for this site:

1. **Button (overlay).** On the kit page (Svelte), render `<a href="{POLAR_CHECKOUT_LINK}" data-polar-checkout data-polar-checkout-theme="light">Comprar USD 19</a>`. Load `@polar-sh/checkout` and call `PolarEmbedCheckout.init()` in `onMount`. Pin the version rather than `@latest`. Add `matiashernandez.dev` under Settings → Embedding (https://polar.sh/docs/features/checkout/embed). If JS fails, the link still opens the hosted checkout.
2. **Webhook route.** Add `src/routes/api/polar/webhook/+server.ts`.
   - Verify the signature with `@polar-sh/sdk`. The `@polar-sh/sveltekit` adapter is marked deprecated (https://polar.sh/docs/integrate/sdk/adapters/sveltekit).
   - On `order.paid`, upsert the subscriber in Kit (`POST /v4/subscribers`), then `POST /v4/tags/{id}/subscribers` with `email_address`. The subscriber must exist before it can be tagged (https://developers.kit.com/api-reference/tags/tag-a-subscriber-by-email-address). This is the same v4 key flow already in `web/src/lib/server/kit.ts`. Add a new tag (`comprador-kit`), but don't add the buyer to the newsletter form unless they opted in.
   - On `order.refunded`, remove the tag.
   - Kit's `POST /v4/purchases` would show revenue in Kit, but it needs OAuth (https://developers.kit.com/api-reference/purchases/create-a-purchase), so skip it.
3. **What the free plan can and can't do.** The free plan has no sequences or visual automations (https://kit.com/pricing). The tag is for segmenting broadcasts (for example, the USD 49 workshop offer), and Polar sends the files.

This fits the Vercel → Cloudflare plan (deferred until selling starts): it's one route with no SDK-specific runtime.

---

## B. Scanner: is Prisma + SQL + package.json too narrow?

### B1. What Chilean companies actually use

**Get on Board.** Data comes from the public API (`/api/v0/categories/{programming,mobile-developer,sysadmin-devops-qa}/jobs`, https://www.getonbrd.com/api/v0/categories), pulled 2026-12-28.
- 155 live posts list Chile, from 61 companies, published 2025-05 to 2026-12.
- A post counts for a stack if the title or body mentions it. This is a snapshot of live posts only; the API has no history.

| Stack | Posts | Companies |
|---|---|---|
| Python | 49 (32%) | 30 |
| TypeScript / Node.js | 42 (27%) / 39 (25%) | 31 / 26 |
| Java | 35 (23%) | 20 |
| ↳ Spring / JPA-Hibernate | 22 / 6 | 14 / 4 |
| .NET / C# | 20 (13%) | 13 |
| ↳ Entity Framework | 5 | 4 |
| NestJS | 14 (9%) | 9 |
| MongoDB | 12 (8%) | 10 |
| Django / FastAPI / SQLAlchemy | 9 / 7 / 2 | 7 / 7 / 2 |
| Ruby / Rails | 9 (6%) | 5 |
| Go | 7 (5%) | 4 |
| PHP / Laravel | 3 (2%) | 3 |
| **Prisma / Drizzle / TypeORM / Sequelize / Mongoose** | **1 / 1 / 0 / 0 / 0** | 1 / 1 / 0 / 0 / 0 |
| DBs: PostgreSQL / Oracle / MySQL / SQL Server | 34 / 22 / 18 / 17 | 24 / 11 / 14 / 12 |

**Stack Overflow survey, Chile respondents.** Raw CSVs from https://github.com/StackExchange/Survey/tree/main/packages/archive/2025 and `/2026`.
- 2025: n=131 (113 answered languages). 2026: n=57, too small to use, though its ranking is similar.

| 2025, Chile | Share |
|---|---|
| Languages | JavaScript 75%, SQL 73%, Python 73%, TypeScript 41%, Java 27%, C# 22%, PHP 21%, Go 14%, Ruby 11% |
| Frameworks (n=93) | Node.js 58%, React 55%, FastAPI 31%, Express 29%, Django 26%, Laravel 12%, ASP.NET Core 12%, Spring Boot 11%, Rails 11%, NestJS 11% |
| Databases (n=102) | PostgreSQL 72%, MySQL 40%, SQL Server 33%, MongoDB 29%, MariaDB 26%, Oracle 13% |

The survey doesn't ask about ORMs.

**What this shows.**
- The job market (companies that hire, which are the ones that need a RAT) leans Python, Java/Spring, Node/Nest and .NET, with Oracle and SQL Server common.
- PHP is visible among survey respondents (21%) but nearly absent from Get on Board posts (2%). It probably lives in agencies and SMEs that don't post there.
- Prisma is a rounding error in both sources.
- Postgres, MySQL and SQL Server cover most relational databases. Oracle (14% of posts) has no `information_schema`; it uses `ALL_TAB_COLUMNS` (https://docs.oracle.com/en/database/oracle/oracle-database/23/refrn/ALL_TAB_COLUMNS.html).

### B2. What to read to cover them

Many stacks already produce **one canonical schema file**, so per-ORM parsers aren't needed:

| Stack | Cheapest deterministic input | Source |
|---|---|---|
| Rails | `db/schema.rb`, "the authoritative source", or `db/structure.sql` | https://guides.rubyonrails.org/active_record_migrations.html |
| EF Core | `Migrations/*ModelSnapshot.cs`, checked into source control | https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/ |
| Laravel | `php artisan schema:dump` → `database/schema/<conn>-schema.sql` (MySQL, MariaDB, Postgres, SQLite), otherwise `database/migrations/*.php` | https://laravel.com/docs/migrations |
| Spring | Flyway `db/migration/*.sql` (**already parsed as SQL**) or Liquibase `db/changelog/db.changelog-master.yaml`. Without them, Hibernate `ddl-auto` and `@Entity` classes are the only source | https://docs.spring.io/spring-boot/how-to/data-initialization.html |
| Django | `models.py` / migrations are Python. `sqlmigrate` needs a live DB connection | https://docs.djangoproject.com/en/stable/ref/django-admin/ |
| Go | golang-migrate/sqlc are plain SQL (already covered). GORM structs aren't | — |
| Node | Prisma, Drizzle (planned), TypeORM/Sequelize decorators/models | — |
| MongoDB/Mongoose | No schema in the DB. Tools infer it by **sampling documents** | https://www.mongodb.com/docs/compass/schema/ |
| Any relational DB | `pg_dump --schema-only` ("object definitions… not data", https://www.postgresql.org/docs/current/app-pgdump.html). `information_schema.columns` shows only columns the user can access (https://www.postgresql.org/docs/current/infoschema-columns.html) | |

**Three approaches compared.**

| | 1. More ORM parsers | 2. Schema-dump / DB introspection | 3. LLM agent skill |
|---|---|---|---|
| Coverage | One parser per ORM, and the long tail never ends | Every relational stack. Not Mongo | Any codebase, including Mongo and free-text use |
| Determinism / CI | Yes | Yes for dump files. A live connection adds credentials to CI | No: output varies by run (scanner-scope.md Q2) |
| Privacy | Code stays local | A **dump** file holds schema only. A **live connection** can read data and needs prod credentials, which security teams refuse | Code goes to the model provider. Consumer Claude plans may train on it if the setting is on; retention is 30 days to 5 years (https://code.claude.com/docs/en/data-usage). A hard sell for a privacy tool |
| Effort | High: about 1 week per ORM with fixtures | Low: the SQL parser already exists. Add dialects (Oracle, T-SQL) plus 3 small parsers (`schema.rb`, EF snapshot, Liquibase YAML) | Low, but it's the crowded category (scanner-scope.md Q2) |
| Accuracy | Model ≠ database (raw tables, legacy columns) | **What's really in the DB**, which is what the RAT must describe | Best guess |

### B3. Recommendation

**Broaden through inputs, not parsers, and keep the skill as the second way in.** This builds on scanner-scope.md option A.

1. **v0 (March):** `datamap-cl scan` takes a repo **or** a schema file.
   - Repo inputs: Prisma, SQL migrations (this also covers Flyway, golang-migrate and sqlc), package.json, and `db/schema.rb`/`structure.sql`.
   - Schema files: `--schema dump.sql`, documented with one-liners for `pg_dump -s`, `mysqldump --no-data` and SSMS "Generate Scripts".
   - Add T-SQL and Oracle DDL to the SQL parser.
   - Add the EF Core `ModelSnapshot.cs` parser. It's regular, generated code (`b.Property<string>("Email")`).
   - Read dependency files beyond package.json (`pom.xml`/`build.gradle`, `*.csproj`, `requirements.txt`/`pyproject.toml`, `Gemfile`, `composer.json`, `go.mod`), so the SDK and transfer table works for every stack. Each one is a small manifest parser feeding the same vendor table.
   - Landing copy: "Funciona con cualquier base SQL: Postgres, MySQL, SQL Server, Oracle".
2. **v0.x:** Laravel migrations (PHP AST is a larger job; `schema:dump` covers most cases meanwhile), Liquibase YAML, and Drizzle.
3. **Leave to the skill (`mapa-datos-personales`):**
   - JPA `@Entity` without migrations, Django models, Mongoose and Mongo.
   - The skill runs the CLI first, then asks the model only about what it reported as `NO CUBIERTO`.
   - The CLI must print which inputs it found and which stacks it couldn't read, so the gap is visible and not silent.
4. **No live DB connection in v0.** A dump file gives the same schema without credentials or data access. An opt-in `--db-url` (read-only, `information_schema` / `ALL_TAB_COLUMNS` only, no row reads) can come later if consulting clients ask for it.

**Don't drop the scanner.** The finding that the scope is too narrow is right. The answer is to make it a schema-dump reader (low effort, all SQL stacks). It shouldn't become more ORM parsers (high effort) or a skill only (crowded, and code leaves the machine). This doesn't conflict with `build-in-public-product.md`, which folds the scanner into the skills pack: the skill is the way in, and the CLI is the deterministic engine under it.

---

## Open questions

1. Polar: does onboarding accept a Chilean individual (persona natural), or only a company? The country list doesn't say. Try onboarding before building the page.
2. Chilean tax treatment of MoR payouts (SII: boleta/factura de exportación de servicios) wasn't researched. Ask an accountant.
3. Should the GitHub benefit use a dedicated org (`matiasfha-kit`)? Seats on paid GitHub org plans are billed per collaborator (https://polar.sh/docs/features/benefits/github-access).
4. The Get on Board sample is 155 live posts. Re-run the count (script logic above) in March, before the launch copy is fixed.
