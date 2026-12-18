// Shared by the app and the scripts in /scripts.
// DATABASE_URL set   → Postgres (Neon in production) through postgres.js.
// DATABASE_URL unset → PGlite, an embedded Postgres stored in ./.pglite (local dev, nothing to install).
import { drizzle as drizzlePg, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import type * as schemaType from './schema.js';

export type Db = PostgresJsDatabase<typeof schemaType>;

export const PGLITE_DIR = './.pglite';

export async function createDb(url: string | undefined, schema: typeof schemaType): Promise<Db> {
	if (url) {
		const { default: postgres } = await import('postgres');
		// prepare: false keeps it compatible with Neon's pooled (pgbouncer) connection string.
		const client = postgres(url, { prepare: false, max: 5 });
		return drizzlePg(client, { schema });
	}

	const { PGlite } = await import('@electric-sql/pglite');
	const { drizzle } = await import('drizzle-orm/pglite');
	const { migrate } = await import('drizzle-orm/pglite/migrator');
	const client = new PGlite(PGLITE_DIR);
	const db = drizzle(client, { schema });
	await migrate(db, { migrationsFolder: './drizzle' });
	// Both drivers expose the same query builder API; the type only differs in driver internals.
	return db as unknown as Db;
}
