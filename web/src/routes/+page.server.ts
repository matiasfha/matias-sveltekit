import type { PageServerLoad } from './$types';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { and, asc, desc, eq, gt, isNotNull, ne, sql } from 'drizzle-orm';
import { countArchived } from '#lib/server/articleList.js';
import { loadSeries } from '#lib/server/series.ts';
import { FEATURED_SERIES, seriesSlug } from '#lib/series.ts';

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
	const seriesP = loadSeries(seriesSlug(FEATURED_SERIES)).catch(() => null);
	try {
		const latestArticles = await db
			.select()
			.from(articles)
			.where(and(isPublic(), eq(articles.era, 'actual'), eq(articles.lang, 'es')))
			.orderBy(desc(articles.publishedAt))
			.limit(4);

		const archivedCount = await countArchived();

		// For the empty state: date of the next scheduled current post (title stays private until it goes out).
		const [next = null] = latestArticles.length
			? []
			: await db
					.select({ publishedAt: articles.publishedAt })
					.from(articles)
					.where(
						and(
							eq(articles.status, 'published'),
							eq(articles.era, 'actual'),
							gt(articles.publishedAt, new Date().toISOString())
						)
					)
					.orderBy(asc(articles.publishedAt))
					.limit(1);

		const [latestVideo = null] = await db
			.select({ slug: articles.slug, title: articles.title, youtubeUrl: articles.youtubeUrl })
			.from(articles)
			.where(and(isPublic(), hasVideo()))
			.orderBy(desc(articles.publishedAt))
			.limit(1);

		return {
			stats: await statsP,
			series: { name: FEATURED_SERIES, parts: (await seriesP)?.parts ?? [] },
			latestVideo,
			archivedCount,
			nextPublication: next?.publishedAt ?? null,
			articles: latestArticles.map((a) => ({
				...a,
				tags: JSON.parse(a.tags || '[]')
			}))
		};
	} catch (e) {
		console.error('Error loading home data:', e);
		return {
			articles: [],
			latestVideo: null,
			archivedCount: 0,
			nextPublication: null,
			stats: await statsP,
			series: { name: FEATURED_SERIES, parts: [] }
		};
	}
};

export const config = {
	isr: {
		expiration: 60
	}
};
