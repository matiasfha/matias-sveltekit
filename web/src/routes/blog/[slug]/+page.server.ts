import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types.js';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import { and, eq } from 'drizzle-orm';
import { loadArticlePage } from '$lib/server/articlePage.js';

export const load: PageServerLoad = async ({ params }) => {
	const [article] = await db
		.select()
		.from(articles)
		.where(and(eq(articles.slug, params.slug), isPublic()))
		.limit(1);

	if (!article) {
		error(404, { message: 'Article not found' });
	}

	return loadArticlePage(article);
};

export const config = {
	isr: {
		expiration: 60
	}
};
