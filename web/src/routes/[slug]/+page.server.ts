import { error, redirect } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import type { PageServerLoad } from './$types';

/** Posts once lived at the root (/no-necesitas-redux) and people still arrive there. */
export const load: PageServerLoad = async ({ params }) => {
	// Scanners ask for /.env or /wp-login.php all day; only a post's slug is worth a query.
	if (/^[a-z0-9]+(-+[a-z0-9.]+)+$/.test(params.slug)) {
		const [post] = await db
			.select({ slug: articles.slug })
			.from(articles)
			.where(and(eq(articles.slug, params.slug), isPublic()))
			.limit(1);
		if (post) redirect(301, `/blog/${post.slug}`);
	}
	error(404, 'Not found');
};
