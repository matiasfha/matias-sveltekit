import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types.js';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { and, eq } from 'drizzle-orm';
import { loadArticlePage } from '#lib/server/articlePage.js';

export const load: PageServerLoad = async ({ params, locals }) => {
	const [article] = await db
		.select()
		.from(articles)
		.where(and(eq(articles.slug, params.slug), isPublic()))
		.limit(1);

	if (!article) {
		error(404, 'Article not found');
	}

	locals.lang = article.lang;
	return loadArticlePage(article);
};

export const config = {
	isr: {
		expiration: 60
	}
};
