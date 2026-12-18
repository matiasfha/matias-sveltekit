// One-off: copies articles from the old SQLite/Turso database into Postgres.
// Usage:
//   pnpm db:copy-sqlite                      → local.db  → local PGlite (./.pglite)
//   DATABASE_URL=postgres://... pnpm db:copy-sqlite  → local.db → Neon
// Re-running is safe: existing slugs are skipped.
import { createClient } from '@libsql/client';

const source = createClient({ url: process.env.SQLITE_URL || 'file:local.db' });
const { rows } = await source.execute('SELECT * FROM articles');
console.log(`Found ${rows.length} articles in SQLite.`);

let sql;
let close;
if (process.env.DATABASE_URL) {
	const { default: postgres } = await import('postgres');
	const client = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
	sql = (text, params) => client.unsafe(text, params);
	close = () => client.end();
} else {
	const { PGlite } = await import('@electric-sql/pglite');
	const { drizzle } = await import('drizzle-orm/pglite');
	const { migrate } = await import('drizzle-orm/pglite/migrator');
	const client = new PGlite('./.pglite');
	await migrate(drizzle(client), { migrationsFolder: './drizzle' });
	sql = async (text, params) => (await client.query(text, params)).rows;
	close = () => client.close();
}

const columns = [
	'id', 'slug', 'title', 'description', 'content', 'banner', 'tags', 'lang', 'status',
	'published_at', 'updated_at', 'reading_time', 'canonical', 'translation_id', 'featured'
];
const placeholders = columns.map((_, i) => `$${i + 1}`).join(', ');
const insert = `INSERT INTO articles (${columns.join(', ')}) VALUES (${placeholders}) ON CONFLICT (slug) DO NOTHING`;

let copied = 0;
for (const row of rows) {
	const values = columns.map((c) => (c === 'featured' ? Boolean(row[c]) : row[c] ?? null));
	await sql(insert, values);
	copied++;
}

await close();
console.log(`Done. Processed ${copied} articles (existing slugs were left untouched).`);
