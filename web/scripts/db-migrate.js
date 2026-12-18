// Applies the SQL migrations in ./drizzle to DATABASE_URL (Neon in production).
// Usage: DATABASE_URL=postgres://... pnpm db:migrate
import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('DATABASE_URL is not set. (Local dev uses PGlite and migrates automatically.)');
	process.exit(1);
}

const client = postgres(url, { prepare: false, max: 1 });
await migrate(drizzle(client), { migrationsFolder: './drizzle' });
await client.end();
console.log('Migrations applied.');
