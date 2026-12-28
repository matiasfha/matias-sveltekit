# Ley 21.719 scanner: scope (issue #49)

Researched 2026-12-28. Primary sources only: the law and decrees as published in the Diario Oficial and indexed by BCN/Ley Chile, plus the competing tools' own repos and docs. "Ley 19.628 art. X" means the article as rewritten by Ley 21.719. Nothing in the repo was changed.

## Verdict

**Build the CLI as specced, with two changes, and launch it in the first week of March 2027.**

1. **Make the output a draft of the "caracterización de actividades de tratamiento"**, not a generic list of findings. DS 662 art. 3 d) lists exactly 11 fields for it and says it "podrá realizarse a través de un registro de actividades de tratamiento" (Q1). The CLI fills in the fields code can answer: data types, sensitive flag, databases, recipients, and possible transfers abroad. It marks the other fields (purpose, legal basis, retention, data subjects) as `COMPLETAR`. Those blanks are what the "scan your repo with me" session is for.
2. **Ship a thin Claude Code skill on top that runs the CLI and reads its JSON.** It should not compete with `compliance-cl` as a prompt. The CLI is the product: deterministic, offline, same output every run, usable in CI. The skill is a second way in.

**Cut:** data-flow analysis in code, generated legal documents (privacy policy, DPA, EIPD), and any "compliance score."

**What beats `compliance-cl`:** it is a prompt that greps (Q2). This is a tested parser with Spanish and Chile-specific rules (RUT, Fonasa/Isapre, RSH), so the same repo gives the same report every time. Its claims sit inside the law's limits: "no es asesoría legal," and no promise to comply "sin abogado." It also fits a CI step.

**Date:** the law starts **15 Oct 2027** (Ley 21.855, Q1). March 2027 leaves 7 months for teams to act on the report, and the consulting funnel needs that time. Keep the date. The page at `/escaner-ley-21719` already says 15 Oct 2027 and "Marzo 2027."

## Comparison of scope options

| | A. Schema CLI + RAT draft (recommended) | B. CLI + data flow in code (Bearer/Privado style) | C. Skill only |
|---|---|---|---|
| What it is | `npx datamap-cl scan`: Prisma, SQL migrations, package.json → `reporte.md` + `datamap.json` laid out as DS 662 art. 3 d) | A + following PII from sources (forms, models) to sinks (SDK calls, logs) in TS/JS | `SKILL.md` + rules; Claude reads the repo |
| Effort, one person part-time | ~4–5 weeks for v0 (parsers, about 60 SDK vendor entries, ES/EN rules, fixtures, report) | Months. Bearer and Privado have built engines over years (Q2). Not doable by March | ~1 week |
| Differentiation | High. No Chile tool parses schemas deterministically, and generic scanners have no Spanish rules (Q2) | High, but Bearer already does sinks for JS/TS | Low. 4+ Chile skills already exist, one with 200★ (Q2) |
| Risk | False positives and negatives from name rules. Low legal risk with a "draft" framing | Scope blowout and a missed date | Lost in the crowd. Output varies by model run |
| Funnel fit | Strong. The `COMPLETAR` blanks are the agenda for the free session. The JSON lets the skill and the CI step reuse it | Same, but it lands late | Weak for stars. Fine for the skills pack |

---

## Findings

### Q1. What the law asks of a dev team, and what code can show

Sources: Ley 21.719 full text, Diario Oficial 13 Dec 2024 (https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf). Ley Chile record idNorma 1209272 (https://www.bcn.cl/leychile/navegar?idNorma=1209272). The Ley Chile XML is at version 2026-02-05 and does not yet show Ley 21.855 (https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=1209272).

**Start date.** Ley 21.719 originally started on "el día primero del mes vigésimo cuarto posterior a la publicación" (transitorio art. 1°), which is 1 Dec 2026. Ley 21.855 (Diario Oficial 23 Nov 2026) replaces that phrase with **"15 de octubre de 2027"** (artículo único N° 2). It also raises the Agencia's council from 3 to 5 members (https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf; Ley Chile idNorma 1230520, https://www.leychile.cl/Consulta/obtxml?opt=7&idLey=21855). Smaller companies get a 12-month period in which the Agencia may issue a written warning instead of a fine (transitorio art. 6°, 2024 PDF).

| Duty | Article | What code can show | Scanner fit |
|---|---|---|---|
| **Registro / inventory.** The law has **no standalone duty to keep a RAT** (no GDPR art. 30 equivalent; "actividades de tratamiento" shows up only in passing). The inventory duties are indirect: art. 14 ter d) requires publishing "las categorías, clases o tipos de datos que trata… los destinatarios… las finalidades… la base de legitimidad". The voluntary prevention model (art. 49 c) requires identifying "la categoría, clase o tipos de datos o bases de datos que administra". | 14 ter d), 49 c) (2024 PDF) | Data categories, databases, recipients | **Core** |
| **DS 662 art. 3 d)** sets the 11 fields of the "caracterización de actividades de tratamiento": (i) data types and whether sensitive, (ii) territorial scope, (iii) databases, (iv) data subjects, (v) purposes, (vi) source, (vii) legal basis, (viii) recipients "incluidos los destinatarios en terceros países", (ix) international transfers and the art. 27 mechanism, (x) deletion periods, (xi) automated decisions. It "podrá realizarse a través de un registro de actividades de tratamiento". Decreto 662 (Hacienda), Diario Oficial 9 Sep 2026 | https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/09/44546/01/2865940.pdf | i, iii, viii, ix from code. Partly xi (ML/scoring SDKs). The rest is `COMPLETAR` | **Core: the report template** |
| **Sensitive data**: "origen étnico o racial, la afiliación política, sindical o gremial, la situación socioeconómica, las convicciones… creencias religiosas, … salud, … perfil biológico humano, … biométricos, … vida sexual, … orientación sexual y … identidad de género". Processing needs express consent (art. 16). Biometrics (16 ter), minors (16 quáter) and geolocation (16 sexies) have their own rules | art. 2 g), 16–16 sexies | Column names (`salud`, `diagnostico`, `isapre`, `huella`, `religion`, `sindicato`, `fecha_nacimiento` + minors, `lat/lng`) | **Core.** Note that "situación socioeconómica" is sensitive in Chile but not under GDPR art. 9 |
| **International transfers**: lawful to adequate countries, or under model clauses, binding corporate rules or certification (art. 27). The Agencia publishes the adequacy list and model clauses (art. 28). The Economy ministry approved model clauses by Res. Ex. RAEX202503748, Diario Oficial 19 Dec 2025 (https://www.diariooficial.interior.gob.cl/publicaciones/2025/12/19/44328/01/2742586.pdf). The responsable must prove compliance (art. 28, last paragraph) | 27–29 | SDKs in package.json whose vendor processes outside Chile | **Core** ("posible transferencia", never a verdict). I found no published adequacy list, so the report can't say "adequate" |
| **Rights**: acceso, rectificación, supresión, oposición, portabilidad, bloqueo (arts. 4–8 ter). Portability means "formato electrónico estructurado, genérico y de uso común" when processing is automated and consent-based (art. 9). Reply within 30 calendar days, extendable once by 30 (art. 11) | 4–11 | Whether export/delete endpoints exist. Hard to prove with name rules | v1, as a checklist only |
| **Security**: pseudonymisation and encryption, CIA plus resilience, restore, regular testing (art. 14 quinquies). Report breaches to the Agencia "sin dilaciones indebidas" (no hour count), keep a register, and notify data subjects for sensitive, children's or financial data (art. 14 sexies) | 14 quinquies, 14 sexies | Encrypted vs. plain columns (e.g. Prisma `@db` or naming like `*_encrypted`), password hashing libs | v1 hint only. Bearer covers this better |
| **Privacy by design/default**: process only "estrictamente necesarios" data, with attention to "plazo de conservación" (art. 14 quáter; proportionality, art. 3 c) | 3 c), 14 quáter | Columns with no visible use; no `deleted_at`/retention job | Out of v0 |
| **Impact assessment (EIPD)**: always required for profiling with legal effects, large-scale processing, systematic monitoring of public areas, and sensitive data under the consent exceptions. The Agencia publishes the list (art. 15 ter) | 15 ter | Flags such as "sensitive data found" plus "profiling SDK" can **suggest** an EIPD | Hint line in the report |
| **Duty to inform**: a public privacy policy with items a)–l), including transfers abroad (h) and retention (i) | 14 ter | Not from schema | Out. The report feeds it |
| **Processors**: a contract with set contents; the processor must report breaches to the responsable | 15 bis | The SDK list is the processor list | The SDK table says "requiere contrato (art. 15 bis)" |
| **Fines**: leve up to 5,000 UTM, grave up to 10,000, gravísima up to 20,000; large repeat offenders 2–4% of revenue (art. 35). Breaking transfer rules is grave (34 ter m) and, if knowing, gravísima (34 quáter h) | 34–35 | n/a | Copy for the landing page |

**The Agencia.** I found no official website and no published instrucción general, EIPD list (art. 15 ter), adequacy list (art. 28) or differentiated standards (art. 14 septies). Ley 21.855 transitorio art. 2° requires the first council nomination within 10 days of 23 Nov 2026, so the Agencia is still being set up. The scanner should cite law articles, and say where the Agencia's lists are still missing.

### Q2. Existing tools

Repo stats are from the GitHub API, 2026-12-28.

| Tool | What it actually does (from its code/README) | Licence | Activity | Gaps vs. this scanner |
|---|---|---|---|---|
| **`Lelemon-studio/compliance-cl`** (https://github.com/Lelemon-studio/compliance-cl) | A Claude Code skill: `SKILL.md` plus markdown packs and templates, with no executable code. Phase 1 tells Claude to grep for `email\|phone\|telefono\|rut\|address\|nombre\|name\|ip\|lat\|lng\|password` and look for vendors in `.env*`/`package.json` (SKILL.md). It then **generates RAT, policy, consent, DPA, transfer annex, breach plan, EIPD** and Ley 21.595 documents, writes `.compliance/state.json`, and offers to implement fixes (MFA, ARCO endpoints). README: "te deja listo para cumplir **sin abogado**." It ships official texts with SHA-256 and an article map (`references/mapa-articulos-21719.md`) | MIT | 200★, 35 forks, created 2026-06-20, **last push 2026-08-14**. README still says the law starts "1 de diciembre de 2026" | Output depends on the model run, so it isn't reproducible and has no CI mode. The grep list is thin: no health or socioeconomic terms, no Fonasa/Isapre. Needs Claude Code. It is broad: two laws, legal documents, a "sin abogado" pitch. Its date is out of date |
| **`Carlos-Dominguez-faber/revisar-datos-personales`** (https://github.com/Carlos-Dominguez-faber/revisar-datos-personales) | A skill: inventory first (schema → forms → types → payloads), then a 10-point checklist. Only three states, `ENCONTRADO / CORRECTO / NO VERIFICABLE`, each with file:line. It suggests a real deletion test with a traceable value | MIT (LICENSE file; the API reports NOASSERTION) | 24★, last push 2026-07-29 | Same issues as any LLM skill. No machine-readable output. Its honest-states rule is worth copying |
| **`Yugoxc/privacy-kit-cl`** (https://github.com/Yugoxc/privacy-kit-cl) | A **runtime library** (Python + Node) that redacts PII before LLM calls, with consent, rights, retention, transfers and ROPA modules and an admin panel | MIT | 11★, last push 2026-07-06 | Different category: runtime, not a scan. A good fit to recommend in the report |
| `MichelChacon/ComplianceDatosCL` (https://github.com/MichelChacon/ComplianceDatosCL) | A Kiro skill for 21.719 + 21.595 | MIT | 3★, 2026-06-26 | Same space as compliance-cl |
| `bemtorres/Ley-21719-Toolkit` (https://github.com/bemtorres/Ley-21719-Toolkit) | Svelte audit app + MCP server + templates. README: "EN CONSTRUCCIÓN" | none | 1★ | Early, AI-compiled |
| `frodriguezc/qley21719` (https://github.com/frodriguezc/qley21719) | Maps the law to Qualys policy/CSPM, read-only | Apache-2.0 | 0★ | Infra, not code |
| **Bearer CLI** (https://github.com/Bearer/bearer) | A SAST tool for JS/TS, Go, Java, PHP, Python, Ruby. It classifies 120+ data types from field and class names and from OpenAPI/SQL/GraphQL/Protobuf files (https://docs.bearer.com/explanations/discovery-and-classification/). `--report privacy` lists subjects and **third parties receiving data types**, as CSV/JSON, "for ROPA" (https://docs.bearer.com/guides/privacy/) | **Elastic License 2.0**, not OSI open source (LICENSE.txt) | 2.8k★, v2.1.3 on 2026-10-28, owned by Cycode | **English-only patterns.** For example, the phone pattern is `telephone\|mobile\|contact\|phone` (`pkg/classification/db/data_type_classification_patterns/100_telephone_number.json`), and code search finds no `telefono`. Prisma isn't mentioned in its docs. It has no idea of Chilean sensitive categories or the 21.719/DS 662 fields |
| **Privado** (https://github.com/Privado-Inc/privado) | Static data-flow scanner: "110 personal data elements", source → sink (third parties, DB, logs), output in `.privado/privado.json`. RoPA reports come through its **cloud** platform | LGPL-3.0 | 670★. Main repo's last release PR was Nov 2025. OSS supports **Java and Python only**, "JS/TS is coming soon", and it needs Docker | No JS/TS (most Chilean SaaS stacks), English only, and RoPA needs the cloud |
| **Microsoft Presidio** (https://github.com/microsoft/presidio) | Runtime PII detection and anonymisation in **text, images and structured data** (NER + regex + checksums), multilingual. It is moving to `data-privacy-stack` | MIT | 12.9k★, active | Not a code scanner. Its country recognizers include Spain but **not Chile** (no RUT) (`presidio-analyzer/.../country_specific/`). Possible later idea: contribute a RUT recognizer for visibility |

**Gap no one fills:** a deterministic, offline, npm-installable scanner for **TS/JS stacks (Prisma, SQL migrations)** with **Spanish/Chilean** rules, whose output follows **DS 662 art. 3 d)**. `npx datamap-cl` is free on npm (registry returns E404 for `datamap-cl`, 2026-12-28).

### Q3. Scope options in detail

**A. Schema CLI + RAT draft (recommended).**
- Inputs: `schema.prisma`, `*.sql` (CREATE/ALTER TABLE, Postgres + MySQL), `package.json` (+ lockfile for transitive analytics SDKs, later).
- Rules: one YAML file per category, ES + EN, with Chile terms: `rut`, `run`, `dv`, `comuna`, `region`, `prevision`/`isapre`/`fonasa` (health), `rsh`/`tramo`/`ingreso`/`renta` (socioeconómica, sensitive under art. 2 g), `etnia`/`pueblo_originario`, `sindicato`, `religion`, `huella`/`rostro`/`voz` (biometric, 16 ter), `fecha_nacimiento` (minors, 16 quáter), `lat/lng/ubicacion` (16 sexies).
- SDK table: vendor, category, HQ country, and "posible transferencia internacional (art. 27)" + "requiere contrato de encargo (art. 15 bis)".
- Output: `reporte.md` (Spanish) with a section per DS 662 art. 3 d) field, `COMPLETAR` where code can't answer, the disclaimer, and `datamap.json`. Exit code for CI later.
- Effort: about 4–5 weeks part-time.
- Risk: name rules miss free-text columns (`notas` holding health data, as revisar-datos-personales warns) → print a warning for every free-text column on a personal table.

**B. A + data flow in code.** Follow `user.email` into `posthog.capture(...)` and similar calls. That is what Bearer's engine and Privado's knowledge graph do (Q2), and doing it by March is unrealistic. A cheap stand-in for v1: grep for the imports of the detected SDKs and list file:line. That gives evidence, not flow.

**C. Skill only.** Fast, but it would be the fifth Chile 21.719 skill (Q2) and the 200★ one ships first in search. It fits the skills pack (matiasfha/skills) as a wrapper over A, not as the scanner itself.

**Form recommendation: both, in order.** The CLI is the repo people star. The skill (`mapa-datos-personales` in the pack) runs `npx datamap-cl scan --json` and then walks the user through the `COMPLETAR` fields (purpose, legal basis, retention), so the LLM fills in only what code can't show. That is a clear line against compliance-cl: facts come from the parser, judgement comes from the person.

### Q4. Recommendation

- **v0 (first week of March 2027):** option A. Prisma + SQL + package.json. ES/EN rules with Chile terms. About 60 SDK vendors. `reporte.md` + `datamap.json` laid out per DS 662 art. 3 d). Footer on every page: "Borrador técnico. No es asesoría legal." No scores.
- **v0.x (March–April):** the Claude Code skill wrapper, a GitHub Action (`--fail-on new-sensitive`) and Drizzle schemas (TS; this site uses Drizzle).
- **Cut:** data flow, legal documents, 21.595, "cumplimiento" scores, runtime redaction (link privacy-kit-cl instead).
- **Clearly better than compliance-cl:** same input gives the same output. Runs offline with no LLM and no account. Fits CI. Has a Spanish/Chile rulebook with tests. Its format follows the decree. Its claims are honest (ENCONTRADO/NO VERIFICABLE style). Its date is current (15 Oct 2027). Credit compliance-cl in the README as the option for drafting documents.
- **Date:** keep March. The law starts 15 Oct 2027 (Ley 21.855), the 12-month warning period for smaller companies follows (transitorio art. 6°), and a team needs months to fill a RAT, so March is early enough to drive sessions. Too late would be after about July 2027.

---

## Open questions

1. **Sensitive "situación socioeconómica":** how aggressive should the rules be? `ingreso`, `sueldo` and `renta` are common in fintech and HR schemas. Flag them as sensitive (art. 2 g) or "revisar"?
2. **Vendor country data:** where does HQ/processing-region data come from, and who keeps it current? Each vendor's DPA page is the primary source, so the list needs a `source_url` per entry.
3. **The Agencia's instructions** (art. 14 septies standards, art. 15 ter EIPD list, art. 28 adequacy list) may come out before October. The report format should leave room for them.
4. **Name `datamap-cl`:** it's free on npm. Also reserve the GitHub org/repo name?
5. **Free-text columns:** warn on every `text`/`notas` column, or only on tables that already hold personal data?
6. **The 21.719 Ley Chile record** still shows version 2026-02-05, without Ley 21.855. Cite the Diario Oficial PDF of Ley 21.855 for the date until BCN updates.
