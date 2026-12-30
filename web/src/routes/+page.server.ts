import type { PageServerLoad } from './$types';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { and, asc, desc, eq, gt, isNotNull, ne, sql } from 'drizzle-orm';
import { countArchived } from '#lib/server/articleList.js';
import { renderMarkdown } from '#lib/server/renderMarkdown.js';
import { openingOf } from '#lib/article.ts';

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

/** The latest posts, oldest first, with their opening paragraphs, for the reader in the hero. */
async function loadReader() {
	const latest = await db
		.select({
			slug: articles.slug,
			title: articles.title,
			content: articles.content,
			series: articles.series,
			part: articles.seriesPart,
			readingTime: articles.readingTime,
			publishedAt: articles.publishedAt
		})
		.from(articles)
		.where(and(isPublic(), eq(articles.era, 'actual'), eq(articles.lang, 'es')))
		.orderBy(desc(articles.publishedAt))
		.limit(4);
	return Promise.all(
		latest.reverse().map(async ({ content, readingTime, ...post }) => ({
			...post,
			minutes: readingTime?.match(/\d+/)?.[0] ?? null,
			opening: openingOf((await renderMarkdown(content, post.title)).html)
		}))
	);
}

/** Date of the next scheduled post. Its title stays private until it goes out. */
async function loadUpcoming() {
	const [next = null] = await db
		.select({ part: articles.seriesPart, publishedAt: articles.publishedAt })
		.from(articles)
		.where(
			and(
				eq(articles.status, 'published'),
				eq(articles.era, 'actual'),
				eq(articles.lang, 'es'),
				gt(articles.publishedAt, new Date().toISOString())
			)
		)
		.orderBy(asc(articles.publishedAt))
		.limit(1);
	return next;
}

const loadLatestVideo = async () => {
	const [video = null] = await db
		.select({ slug: articles.slug, title: articles.title, youtubeUrl: articles.youtubeUrl })
		.from(articles)
		.where(and(isPublic(), hasVideo()))
		.orderBy(desc(articles.publishedAt))
		.limit(1);
	return video;
};

export const load: PageServerLoad = async () => {
	// The home still renders when one of its parts fails.
	const safe = <T>(part: Promise<T>, fallback: T) =>
		part.catch((e) => {
			console.error('Error loading home data:', e);
			return fallback;
		});
	const [posts, upcoming, latestVideo, archivedCount, stats] = await Promise.all([
		safe(loadReader(), []),
		safe(loadUpcoming(), null),
		safe(loadLatestVideo(), null),
		safe(countArchived(), 0),
		loadStats()
	]);
	return { posts, upcoming, latestVideo, archivedCount, stats };
};

export const config = {
	isr: {
		expiration: 60
	}
};
