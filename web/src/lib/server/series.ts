import { and, asc, eq, isNotNull } from 'drizzle-orm';
import { db, articles } from '#lib/server/db/index.js';
import { seriesSlug, type SeriesPart } from '#lib/series.ts';

/** Every published or scheduled post of the series whose slug matches, in part order. Drafts stay hidden. */
export async function loadSeries(slug: string): Promise<{ name: string; parts: SeriesPart[] } | null> {
	const rows = await db
		.select({
			series: articles.series,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			part: articles.seriesPart,
			publishedAt: articles.publishedAt
		})
		.from(articles)
		.where(and(eq(articles.status, 'published'), isNotNull(articles.series)))
		.orderBy(asc(articles.seriesPart), asc(articles.publishedAt));

	const matching = rows.filter((r) => r.series && seriesSlug(r.series) === slug);
	if (!matching.length) return null;
	const now = new Date().toISOString();
	return {
		name: matching[0].series!,
		parts: matching.map(({ series: _s, ...r }) => {
			const live = r.publishedAt <= now;
			// Scheduled posts: keep the date, hide title, slug and summary until they go out.
			return live ? { ...r, live } : { ...r, slug: `parte-${r.part ?? ''}-${r.publishedAt}`, title: '', description: null, live };
		})
	};
}
