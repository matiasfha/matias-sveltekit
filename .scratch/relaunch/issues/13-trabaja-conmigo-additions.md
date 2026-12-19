# Trabaja conmigo: "Para quién es" + case study slot
Type: task
Status: resolved
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Trabaja conmigo, Empty states)

- Add "Para quién es / para quién no es" (team size, stack, budget). Matías supplies criteria.
- Case study section, hidden until the first case study exists.

## Answer
Criteria (Matías, 2026-12-18): any team size, any stack with git + code review + CI, no budget line. Added "Para quién es / No es para ti si…" section; FAQ team-size answer changed from 20–200 devs to any size. Case studies: `CASE_STUDIES` array in `web/src/lib/site.ts`; "Casos" section renders only when non-empty.
