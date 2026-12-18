import type { PageServerLoad } from './$types';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import { and, desc, eq, isNotNull } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
	try {
		const latestArticles = await db
			.select()
			.from(articles)
			.where(and(isPublic(), eq(articles.lang, 'es')))
			.orderBy(desc(articles.publishedAt))
			.limit(4);

		const [latestVideo = null] = await db
			.select({ slug: articles.slug, title: articles.title, youtubeUrl: articles.youtubeUrl })
			.from(articles)
			.where(and(isPublic(), isNotNull(articles.youtubeUrl)))
			.orderBy(desc(articles.publishedAt))
			.limit(1);

		return {
			latestVideo,
			articles: latestArticles.map((a) => ({
				...a,
				tags: JSON.parse(a.tags || '[]')
			}))
		};
	} catch (e) {
		console.error('Error loading home data:', e);
		return { articles: [], latestVideo: null };
	}
};

export const config = {
	isr: {
		expiration: 60
	}
};
