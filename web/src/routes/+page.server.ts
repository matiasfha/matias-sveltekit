import type { PageServerLoad } from './$types';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import { and, desc, eq, isNotNull, ne, sql } from 'drizzle-orm';

// A post with a real video: not null and not an empty string left by the editor.
const hasVideo = () => and(isNotNull(articles.youtubeUrl), ne(articles.youtubeUrl, ''));

async function loadStats() {
	try {
		// A post and its translation count once: group by translation_id, falling back to the post's own id.
		const piece = sql`coalesce(${articles.translationId}, ${articles.id})`;
		const [{ value: articleCount }] = await db
			.select({ value: sql<number>`count(distinct ${piece})`.mapWith(Number) })
			.from(articles)
			.where(isPublic());
		const [{ value: videoCount }] = await db
			.select({ value: sql<number>`count(distinct ${piece})`.mapWith(Number) })
			.from(articles)
			.where(and(isPublic(), hasVideo()));
		return { articles: articleCount, videos: videoCount };
	} catch (e) {
		console.error('Error loading home stats:', e);
		return null;
	}
}

export const load: PageServerLoad = async () => {
	const statsP = loadStats();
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
			.where(and(isPublic(), hasVideo()))
			.orderBy(desc(articles.publishedAt))
			.limit(1);

		return {
			stats: await statsP,
			latestVideo,
			articles: latestArticles.map((a) => ({
				...a,
				tags: JSON.parse(a.tags || '[]')
			}))
		};
	} catch (e) {
		console.error('Error loading home data:', e);
		return { articles: [], latestVideo: null, stats: await statsP };
	}
};

export const config = {
	isr: {
		expiration: 60
	}
};
