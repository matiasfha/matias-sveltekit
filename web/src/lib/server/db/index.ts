import { env } from '$env/dynamic/private';
import { building } from '$app/environment';
import { and, eq, lte } from 'drizzle-orm';
import * as schema from './schema.js';
import { createDb, type Db } from './client.js';

// Not opened during `vite build` (SvelteKit imports server modules to analyse routes).
export const db: Db = building ? (null as unknown as Db) : await createDb(env.DATABASE_URL, schema);

/** Visible to readers: published, and its publish date has arrived (a future date means scheduled). */
export function isPublic() {
	return and(
		eq(schema.articles.status, 'published'),
		lte(schema.articles.publishedAt, new Date().toISOString())
	);
}

export * from './schema.js';
