import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types.js';
import { db, articles } from '$lib/server/db/index.js';
import { eq } from 'drizzle-orm';
import { loadArticlePage } from '$lib/server/articlePage.js';

// Shareable draft preview: anyone with the secret link can read the post, published or not.
export const load: PageServerLoad = async ({ params, setHeaders }) => {
	if (params.token.length < 20) error(404, 'Not found');

	const [article] = await db
		.select()
		.from(articles)
		.where(eq(articles.previewToken, params.token))
		.limit(1);

	if (!article) error(404, 'Not found');

	setHeaders({ 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow' });
	return { ...(await loadArticlePage(article)), preview: true };
};
