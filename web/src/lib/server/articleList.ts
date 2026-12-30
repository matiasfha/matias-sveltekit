import { and, desc, eq } from 'drizzle-orm';
import { metaDescription } from '#lib/seo.ts';
import { db, articles, isPublic } from '#lib/server/db/index.js';

export type Era = 'actual' | 'archivo';

/** Public posts of one era, with parsed tags and the most used topics. Shared by /blog and /blog/archivo. */
export async function loadArticleList(era: Era) {
	const rows = await db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			banner: articles.banner,
			tags: articles.tags,
			lang: articles.lang,
			theme: articles.theme,
			publishedAt: articles.publishedAt,
			readingTime: articles.readingTime,
			featured: articles.featured,
			youtubeUrl: articles.youtubeUrl
		})
		.from(articles)
		.where(and(isPublic(), eq(articles.era, era)))
		.orderBy(desc(articles.publishedAt));

	const tagCounts = new Map<string, number>();
	const list = rows.map((a) => {
		let tags: string[] = [];
		try {
			tags = JSON.parse(a.tags || '[]');
		} catch {
			tags = [];
		}
		for (const t of tags) {
			const tag = t.trim();
			if (tag) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
		}
		// The archive is a text list: no covers, and a short summary keeps the page light.
		if (era === 'archivo') return { ...a, tags, banner: null, description: metaDescription(a.description, 120) };
		return { ...a, tags };
	});

	const popularTags = [...tagCounts.entries()]
		.sort((a, b) => b[1] - a[1])
		.slice(0, 15)
		.map(([name, count]) => ({ name, count }));

	return { articles: list, popularTags };
}

/** Number of public archived posts, for "Ver el archivo (N artículos)" links. */
export async function countArchived() {
	return db.$count(articles, and(isPublic(), eq(articles.era, 'archivo')));
}
