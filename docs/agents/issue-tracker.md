# Issue tracker: GitHub issues

Hard rule (Matías, 2026-12-22): all tracking goes in GitHub issues on `matiasfha/matias-sveltekit`. The repo is public: no secrets or private details in issues.

## Conventions

- One issue per piece of work; label `relaunch` for the site relaunch.
- Use task lists (`- [ ]`) for the steps; say who owns each step when it's Matías's.
- Comment on the issue as work progresses; close it with a comment that says what was done (commits, what was checked).
- Decisions worth keeping also get one line in `.scratch/relaunch/map.md` ("Decisions so far"), with the issue number.

## When a skill says "publish to the issue tracker"

`gh issue create --label <label> --title "..." --body-file <file>`.

## When a skill says "fetch the relevant ticket"

`gh issue view <number> --comments`.

## History

`.scratch/relaunch/issues/` holds the earlier local tickets (01–24). Open ones were moved to GitHub (#44–#51) and are marked `Status: moved`; it is an archive, don't add new files there.
