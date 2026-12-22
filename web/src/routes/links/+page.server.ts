import { and, desc, eq } from 'drizzle-orm';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import type { PageServerLoad } from './$types';

export const config = { isr: { expiration: 60 } };

// The one link in every social bio: latest posts first (each with its Short), then newsletter and consulting.
export const load: PageServerLoad = async () => {
	try {
		const posts = await db
			.select({
				slug: articles.slug,
				title: articles.title,
				shortUrl: articles.shortUrl,
				youtubeUrl: articles.youtubeUrl,
				publishedAt: articles.publishedAt
			})
			.from(articles)
			.where(and(isPublic(), eq(articles.era, 'actual'), eq(articles.lang, 'es')))
			.orderBy(desc(articles.publishedAt))
			.limit(6);
		// A Short pasted in the video field counts too.
		return {
			posts: posts.map(({ youtubeUrl, ...p }) => ({
				...p,
				shortUrl: p.shortUrl || (youtubeUrl?.includes('/shorts/') ? youtubeUrl : null)
			}))
		};
	} catch (e) {
		console.error('Error loading /links:', e);
		return { posts: [] };
	}
};
