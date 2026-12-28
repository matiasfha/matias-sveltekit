# What to build in public next (issue #49)

Researched 2026-12-28 against `main` @ 86b7871. Primary sources only: vendor docs and changelogs, the MCP spec, the Stack Overflow 2025 survey, GitHub Octoverse 2025, Chilean official sources, and the repositories of comparable projects (star counts from the GitHub API on 2026-12-28). Every claim has a URL. Nothing in the app was changed.

## Verdict

**Build an open-source, Spanish-first skills pack (a Claude Code plugin that follows the Agent Skills standard), and ship one skill a week.** Call it something like `habilidades` / `matias-skills`. This is the free version of the USD 19 context-engineering kit: the CLAUDE.md starter, the request template and the review checklist. Each skill is one post. The README sends readers to the newsletter.

Why this one:

1. **The shape is proven.** Matt Pocock's `mattpocock/skills` (created Feb 2026) has 359k stars and is installable from Anthropic's official marketplace. Its README sends readers to a newsletter of "~60,000 other devs" (https://github.com/mattpocock/skills). On skills.sh its skills have about 5.7M installs (https://skills.sh). `obra/superpowers` has 345k stars (https://github.com/obra/superpowers).
2. **The Spanish slot is empty.** GitHub searches for Spanish skills repos found almost nothing (one repo with 0 stars). Portuguese already has several with 50 to 160 stars (searches in Q6).
3. **It is cross-tool.** Agent Skills is an open standard (https://agentskills.io). Copilot code review reads `AGENTS.md`, `CLAUDE.md` and agent skills (https://docs.github.com/en/copilot/concepts/agents/code-review). One artifact reaches Claude Code, Copilot and Cursor users.
4. **It ships every week, and the value can be measured.** `claude plugin eval` runs a skill against test cases and compares it with a no-plugin baseline (https://code.claude.com/docs/en/plugin-evals). Posts like "with vs. without the skill" give people evidence instead of opinion, which suits an audience that distrusts AI output (Q1).

**Optional second: a Spanish pattern library on matiashernandez.dev** ("patrones"). Each skill gets a page that explains the pattern behind it, with a newsletter box. It is the SEO and site half of the same work, not a separate product.

**Scanner: fold it in. Don't ship it as a standalone CLI.** Since the scanner was planned, the niche has filled up. `Lelemon-studio/compliance-cl` is a Claude Code skill for Ley 21.719 with 200 stars. It maps personal data and transfers abroad, then writes the RAT, DPA and privacy policy (https://github.com/Lelemon-studio/compliance-cl). Two more exist (Q5). The law's start date also moved to 15 Oct 2027 (Q5). Ship the data map as one skill in the pack (`mapa-datos-personales`), keeping the March 2027 date the page promises, and point `/escaner-ley-21719` at it.

## Comparison

Scores are 1 to 5, where 5 is best. "Ladder fit" means how directly it feeds newsletter, then the USD 19 kit, the USD 49 workshop, the USD 79 course, the USD 249 cohort, and consulting.

| # | Candidate | Ladder fit | Effort for one person | Weekly shippable | Competition (5 = open) | Churn and maintenance (5 = low) | Total |
|---|---|---|---|---|---|---|---|
| A | **Spanish skills pack (plugin + Agent Skills)** | 5 | 4 (Markdown, evals) | 5 | 4 | 3 | **21** |
| B | Spanish pattern library (site content) | 4 | 5 | 5 | 4 | 4 | 22, but it is not a product on its own |
| C | Context linter CLI for CLAUDE.md / AGENTS.md | 3 | 3 | 4 | 1 | 2 | 13 |
| D | Eval/review harness for AI-written PRs | 3 (good for consulting) | 2 | 3 | 1 | 1 | 10 |
| E | LatAm MCP servers (SII, payments) | 2 | 2 | 3 | 2 | 1 | 10 |
| F | Scanner, generalized (data-map CLI) | 2 | 2 | 3 | 1 | 3 | 11 |

The picks are **A + B, run as one stream of work**. From C, D and F, take the good parts as individual skills.

## Candidates

### A. Spanish skills pack (primary)

- **What it is.** A public repo that is also a Claude Code plugin marketplace: `.claude-plugin/marketplace.json` plus `plugin.json`, installed with `claude plugin install <name>@<marketplace>` (https://code.claude.com/docs/en/plugins/publish). Each skill is a `SKILL.md` (https://code.claude.com/docs/en/skills) in the Agent Skills format, so it also installs in other agents with `npx skills add owner/repo` (https://skills.sh). The first skills are the kit contents: `contexto-inicial` (CLAUDE.md/AGENTS.md starter), `pedido` (request template to plan), `revisar-pr` (review checklist), and later `auditar-contexto` and `mapa-datos-personales`.
- **Who it serves.** LatAm developers who already use Claude Code, Cursor or Copilot and want repeatable workflows, in Spanish. Claude Code has a `language` setting, but it changes only the replies (https://code.claude.com/docs/en/settings-reference#language). Workflows written in Spanish, for Spanish-speaking teams, are a different thing.
- **Ladder.**
  - Newsletter: the README CTA, as `mattpocock/skills` does.
  - USD 19 kit: the opinionated, stack-specific bundle with walkthrough videos, plus filled-in templates for SvelteKit, Next and Rails.
  - Workshop: "agents in production" uses these skills live.
  - Course: the pattern library (B) is the outline.
  - Consulting: "I set this up in your repo." `CLAUDE.md` and project skills are committed for the team (https://code.claude.com/docs/en/memory, https://code.claude.com/docs/en/skills).
- **Effort.** About 4 to 6 hours a week. Each skill is Markdown plus an eval suite. `claude plugin validate --strict` and `claude plugin eval` can run in CI (https://code.claude.com/docs/en/plugins/publish, https://code.claude.com/docs/en/plugin-evals).
- **How public it can be.** Very. One skill or one eval result a week. Each produces a post ("the problem, the skill, with vs. without"), a short video, and an issue thread.
- **Risks.**
  - **Platform churn.** The Claude Code changelog has 470 version headings up to 2.1.358 (https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md). Plugin features keep gaining minimum-version requirements, for example v2.1.292, v2.1.305 and v2.1.323 (https://code.claude.com/docs/en/plugins/publish). Mitigation: stay on standard Agent Skills fields. Claude Code-only frontmatter is a hard error outside Claude Code (https://code.claude.com/docs/en/skills).
  - **Context cost.** Every installed skill's name and description load into context on every turn (https://code.claude.com/docs/en/plugins). Keep the pack small.
  - **Competition from English packs.** That is fine, because the angle is language, LatAm context and measured results.

### B. Spanish pattern library (optional second)

- **What it is.** Pages under `/patrones/<slug>` on the existing site. Each one covers one pattern (instruction budget, path-scoped rules, hooks vs. instructions, plan-then-execute, review with verification) and links to the skill that implements it.
- **Grounding.** The vendor docs give each pattern a source to cite:
  - Claude Code says to keep each CLAUDE.md "under 200 lines" and to enforce must-happen rules with hooks, not instructions (https://code.claude.com/docs/en/memory).
  - Cursor-style rules say "under 500 lines" (https://docs.grok.com/build/agents-window/rules).
  - Copilot reads `.github/copilot-instructions.md`, `*.instructions.md`, `AGENTS.md` or `CLAUDE.md` (https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions).
- **Ladder.** Captures search traffic and feeds the newsletter. It becomes the course outline.
- **Effort and risk.** Lowest effort. The risk is that it reads as content, not a product, which is why it rides on A.

### C. Context linter CLI (fold into A as `auditar-contexto`)

- **Already built in.** Claude Code ships `/doctor prompt-audit`. It finds instructions written for older models, references to files that don't exist, and contradictions across CLAUDE.md, AGENTS.md, rules and skills (https://code.claude.com/docs/en/memory). `/init` also "suggests improvements" to an existing CLAUDE.md (same page).
- **Crowded.** A GitHub search for "CLAUDE.md lint" returns at least 10 linters, all with 0 stars (for example `aw3-technology/claude-md-linter`, `ahmed-i-badawi/claude-md-lint`, `Penloom-Studio/claude-md-lint`). "AGENTS.md linter" returns more (`gh search repos`, 2026-12-28).
- **Verdict.** A standalone CLI competes with a free built-in feature. A Spanish skill that runs the audit and grades the result against a published rubric is worth one week of A.

### D. Eval/review harness for AI-written PRs (content for the workshop and consulting, not a product)

- **First-party competition.** Anthropic has managed Code Review on Team/Enterprise, `/code-review` on any plan, Ultrareview, and GitHub Actions (https://code.claude.com/docs/en/code-review). GitHub has Copilot code review with automatic review on paid plans, which uses `AGENTS.md` and skills (https://docs.github.com/en/copilot/concepts/agents/code-review). Generic evals are covered by `promptfoo` (28.9k stars, https://github.com/promptfoo/promptfoo).
- **Demand exists.** In the 2025 survey, 66% name "almost right, but not quite" as their top frustration and 45.2% say debugging AI code takes longer (https://survey.stackoverflow.co/2025/ai). Octoverse counts more than 1M Copilot coding agent PRs from May to Sep 2025 (https://blog.github.com/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/).
- **Verdict.** Too much platform churn and too much vendor competition for a one-person product. It is the best topic for the USD 49 workshop and for CTO consulting, using `revisar-pr` plus `REVIEW.md` customization (https://code.claude.com/docs/en/code-review).

### E. LatAm MCP servers (SII, local payments)

- **Payments are covered.** Mercado Pago runs an official remote MCP server (`https://mcp.mercadopago.com/mcp`) for Cursor, VS Code, Claude and ChatGPT (https://www.mercadopago.com.mx/developers/en/docs/mcp-server/connection, https://www.mercadopago.com.ar/developers/en/docs/mcp-server/tools).
- **SII is taken.** `Taksuma-0/mi-sii-mcp` is in the official MCP Registry and covers IVA, F29, F22 and boletas (https://github.com/Taksuma-0/mi-sii-mcp). There are also DTE invoicing servers (https://github.com/bperezpereira/mcp) and Siigo (Colombia) servers (https://github.com/jdlar1/siigo-mcp).
- **High churn.** MCP revision 2026-07-28 removed sessions and the `initialize` handshake, added `server/discover`, and deprecated Roots, Sampling and Logging (https://modelcontextprotocol.io/specification/2026-07-28/changelog).
- **Wrong audience.** The users are SMB owners and accountants, not the developer audience for the newsletter. There is also tax-advice liability.
- **Verdict.** Drop as a product. "Build an MCP server" can be one workshop module.

### F. Scanner, generalized

- **The date moved.** Ley 21.719 was published 13 Dec 2024 with a start date of 1 Dec 2026 (Diario Oficial, 9 Sep 2026, Decreto 662 recitals, https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/09/44546/01/2865940.pdf). Congress then moved the start to 15 Oct 2027 (https://www.camara.cl/cms/2026/11/05/proteccion-de-datos-comision-aprobo-postergar-entrada-en-vigencia-de-la-ley/). The change was published as Ley 21.855 (https://actualidadjuridica.doe.cl/ley-21-855-posterga-vigencia-de-nueva-ley-de-datos-personales/).
- **The same decree regulates the voluntary "modelo de prevención de infracciones".** That compliance program requires a data protection officer (same PDF). It is a natural hook for consulting, not for a CLI.
- **Competition.**
  - `compliance-cl`: 200 stars, MIT, a Claude Code skill that maps data and writes the RAT, DPA and risk matrix (https://github.com/Lelemon-studio/compliance-cl).
  - `revisar-datos-personales`: 24 stars, a skill with a 10-point checklist and file:line evidence (https://github.com/Carlos-Dominguez-faber/revisar-datos-personales).
  - `privacy-kit-cl`: 11 stars, a runtime PII redaction library on npm (https://github.com/Yugoxc/privacy-kit-cl).
- **Small audience.** It is Chile-only. Chile is 131 of 35,369 country answers (0.4%) in the 2025 survey (https://survey.stackoverflow.co/2025/developers). That is not a census, but it is a hint of size.
- **Verdict.** Fold it into A as `mapa-datos-personales`. Keep the non-legal framing the page already uses.

## Findings

### Q1. Who the audience is and what they struggle with

- 84% of developers use or plan to use AI tools. 47.1% use them daily, and 50.6% of professional developers do. Favorable sentiment is about 60%, down from more than 70% in 2023 and 2024 (https://survey.stackoverflow.co/2025/ai).
- 33% trust AI accuracy and 46% distrust it. Experienced developers distrust it most (same page).
- About 31% use agents at work. 37.9% have no plans to, and 17.4% plan to (same page). Moving people from chat to agents is the gap the site already promises to fill.
- Among agent users, 40.8% use Claude Code and 67.9% use Copilot. Cursor is not listed (same page).
- The survey publishes no AI-usage breakdown by country or language. Respondents by country: Brazil 822, Mexico 284, Argentina 222, Colombia 202, Chile 131, Spain 716 (https://survey.stackoverflow.co/2025/developers).
- Octoverse 2025: LatAm added about 3.2M developers in a year, or about 6 per minute. TypeScript is now the most used language on GitHub. Repos that import an LLM SDK grew 178% (https://blog.github.com/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/).

### Q2. One artifact reaches all three tools

- Claude Code skills follow Agent Skills (https://code.claude.com/docs/en/skills). The standard came from Anthropic and is open (https://agentskills.io).
- AGENTS.md is stewarded by the Agentic AI Foundation under the Linux Foundation. More than 60k projects use it, and the list of readers includes Cursor, Copilot coding agent, Codex, Gemini CLI, Zed and Windsurf (https://agents.md/).
- Claude Code reads `AGENTS.md` when there is no `CLAUDE.md` (https://code.claude.com/docs/en/memory).
- Copilot reads `AGENTS.md`, or a root `CLAUDE.md`/`GEMINI.md` (https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions). Copilot code review also uses skills (https://docs.github.com/en/copilot/concepts/agents/code-review).
- `cursor.com/docs/context/rules` now 308-redirects to docs branded "Grok Build", which still use `.cursor/rules` and AGENTS.md (https://docs.grok.com/build/agents-window/rules). Cursor's own surface is in flux. That is another reason not to build anything Cursor-specific.

### Q3. Distribution mechanics for a plugin

- A plugin bundles skills, agents, hooks and MCP servers. A marketplace is just a git repo with `.claude-plugin/marketplace.json`, and there is "no submission form" (https://code.claude.com/docs/en/plugins, https://code.claude.com/docs/en/plugins/publish).
- Anthropic's directory needs a paid claude.ai plan to submit. It refuses hooks and local MCP servers from unverified organizations (https://code.claude.com/docs/en/plugins/publish). For that reason, keep v1 skills-only.
- `claude plugin eval init` proposes cases and graders. Graders can be a regex, tool-call checks or a model-judged rubric. You can compare against a no-plugin baseline and gate CI on the score (https://code.claude.com/docs/en/plugin-evals).

### Q4. Comparable build-in-public products

- `mattpocock/skills`: 359,287 stars, created 2026-02-03. The README pitches it as "skills for real engineering - not vibe coding" and links to the AI Hero newsletter (https://github.com/mattpocock/skills). AI Hero sells "courses, cohorts, events" (https://www.aihero.dev/). This is the same ladder Matías plans, in English.
- `anthropics/skills`: 213k stars (https://github.com/anthropics/skills). `obra/superpowers`: 345k stars (https://github.com/obra/superpowers).
- The skills.sh leaderboard shows install counts for each skill. That is a public signal you get without adding telemetry (https://skills.sh).

### Q5. Scanner landscape

See candidate F. The site page (`web/src/routes/escaner-ley-21719/+page.svelte`) promises Prisma, SQL migrations and `package.json`, a Spanish report, a March 2027 launch, and "no es asesoría legal". All of that fits in a skill. `SCANNER_REPO_URL` in `web/src/lib/site.ts` could point at the pack's skill folder.

### Q6. How empty the Spanish slot is

These are fuzzy GitHub searches, so the counts are indicative only (`gh search repos --sort stars`, 2026-12-28):
- "agent skills en español": 1 repo, 0 stars (`rodrigoasd123/sdd-skills-es`).
- "skills claude code español", "AGENTS.md español", "plugin claude code chile": no results.
- "skills para claude code": Portuguese repos at 158, 144 and 103 stars.

## First 4 weeks (recommended pick)

The repo is public from day 1. Each week ends with a tagged release, one newsletter issue and one post on the site. Put a Kit tag on the README CTA (for example `skills`) to measure the funnel.

| Week | Ship | Post / video | Signal to watch |
|---|---|---|---|
| 1 (4–10 Jan) | The repo with `marketplace.json` and `plugin.json`, CI running `claude plugin validate --strict`. Skills `contexto-inicial` (a CLAUDE.md/AGENTS.md under 200 lines, in Spanish) and `pedido` (request template to plan). Install instructions for Claude Code and `npx skills add` | "Mi CLAUDE.md en 60 líneas y por qué cada una": the before/after on this site's own repo. A 5-min video of the install and first run | Subscribers tagged `skills` from the README. Stars and forks only as secondary signals |
| 2 (11–17 Jan) | `revisar-pr` (review checklist) and the first `claude plugin eval` suite with a baseline comparison, results committed | "¿Sirve mi skill? La medí": with vs. without, in numbers. That speaks to the 66% "almost right" frustration | Replies and issues asking for a skill for their own stack. That is demand for the kit |
| 3 (18–24 Jan) | `auditar-contexto` (wraps `/doctor prompt-audit` plus a published Spanish rubric) and a Copilot/Cursor compatibility note (AGENTS.md, skills) | Live audit of 2–3 reader repos (call for volunteers in the newsletter). Video | How many repos get volunteered. That is the earliest signal for the workshop or consulting |
| 4 (25–31 Jan) | `mapa-datos-personales` preview (the scanner, folded in: Prisma, SQL, package.json to `reporte.md`). Retro issue | "La Ley 21.719 ahora parte el 15-oct-2027: qué revisar en tu código" plus a 4-week retro (numbers in public) | Engagement on the scanner skill vs. the general skills. Kit growth vs. December's baseline (`get_growth_stats`). Decide whether week 5 is more skills or the paid kit |

## Open questions

1. **What the paid kit adds on top of free skills.** Candidates: stack-specific filled templates, walkthrough videos, eval results per stack, a private Q&A. It has to be clearly more than the repo.
2. **Repo and marketplace name.** The plugin `name` is permanent once people install it (https://code.claude.com/docs/en/plugins/publish). Pick it before week 1.
3. **Bilingual skills?** Spanish-only is the differentiator. English descriptions might help discovery on skills.sh. Possible approach: descriptions in English, bodies in Spanish. Test it.
4. **Scanner page copy.** Change `/escaner-ley-21719` from "CLI `npx datamap-cl`" to "skill in the pack" and fix the dates? Issue #49's checklist would change accordingly. Should the `scanner-waitlist` tag stay?
5. **Compete with or credit `compliance-cl`?** Its scope (legal documents, "sin abogado") is broader and riskier. Staying with "data map only, not legal advice" is a clear position, and linking to it may build goodwill.
6. **Anthropic's directory.** It needs a paid claude.ai plan to submit, and Verified status for hooks and MCP (https://code.claude.com/docs/en/plugins/publish). Is it worth it for reach, or is your own marketplace plus skills.sh enough for v1?
7. **The issue rule.** Per the tracking rule, the 4-week plan should become GitHub issues (one per week) once approved.
