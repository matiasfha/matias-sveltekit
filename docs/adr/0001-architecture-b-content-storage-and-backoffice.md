# 1. Architecture B: Turso SQLite, Drizzle ORM, and Better Auth

Date: 2026-11-17

## Status
Accepted

## Context
Publishing via pure Git static rebuilds introduces a 1-2 minute build delay on Vercel and requires desktop Git operations. Matías wants full content ownership, an in-browser rich text backoffice editor, instant publishing, and zero reliance on third-party SaaS lock-in.

## Decision
1. **Database**: **Turso (LibSQL / SQLite at the edge)** with **Drizzle ORM**. Fully supported on Vercel with zero cold starts.
2. **Authentication**: **Better Auth** with the Drizzle SQLite adapter. Runs against Turso, with GitHub OAuth ("Sign in with GitHub") and SvelteKit server hooks. Admin access is restricted to Matías.
3. **Content Lifecycle**:
   - Posts are authored in `/admin` via a rich-text / markdown editor (TipTap).
   - Saving writes directly to Turso. Routes render instantly on next request (0-second build wait).
   - One-click / automated "Export to Markdown" synchronizes posts back to local `.md` / `.svx` files in Git for 100% offline ownership.
4. **Migration**: Existing SVX articles in `web/src/routes/blog/post/` are parsed and seeded into Turso via a migration script, preserving original slugs, Cloudinary banners, and SEO.
