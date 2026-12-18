import type { PageServerLoad } from './$types.js';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import { desc } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
	const allArticles = await db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			banner: articles.banner,
			tags: articles.tags,
			lang: articles.lang,
			publishedAt: articles.publishedAt,
			readingTime: articles.readingTime,
			featured: articles.featured,
			youtubeUrl: articles.youtubeUrl
		})
		.from(articles)
		.where(isPublic())
		.orderBy(desc(articles.publishedAt));

	const tagCounts = new Map<string, number>();
	const parsedArticles = allArticles.map((a) => {
		let tagsList: string[] = [];
		try {
			tagsList = JSON.parse(a.tags || '[]');
		} catch {
			tagsList = [];
		}
		tagsList.forEach((t) => {
			const cleanTag = t.trim();
			if (cleanTag) {
				tagCounts.set(cleanTag, (tagCounts.get(cleanTag) || 0) + 1);
			}
		});
		return {
			...a,
			tags: tagsList
		};
	});

	// Sort tags by frequency
	const popularTags = [...tagCounts.entries()]
		.sort((a, b) => b[1] - a[1])
		.slice(0, 15)
		.map(([name, count]) => ({ name, count }));

	const featured = parsedArticles.find((a) => a.featured) || parsedArticles[0];

	return {
		articles: parsedArticles,
		popularTags,
		featured
	};
};

export const config = {
	isr: {
		expiration: 60
	}
};
