import type { PageServerLoad } from './$types';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { desc } from 'drizzle-orm';
import { topicSlug } from '#lib/article.ts';
import getExternalArticles from '#lib/api/getAllExternalArticles.ts';

// Old topic URLs keep working: articles from the DB with this tag, plus guest articles.
export const load: PageServerLoad = async ({ params }) => {
	const tag = topicSlug(params.tag);

	const rows = await db
		.select({
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			tags: articles.tags,
			lang: articles.lang,
			publishedAt: articles.publishedAt,
			youtubeUrl: articles.youtubeUrl
		})
		.from(articles)
		.where(isPublic())
		.orderBy(desc(articles.publishedAt));

	const posts = rows
		.map((a) => {
			let tags: string[] = [];
			try {
				tags = JSON.parse(a.tags || '[]');
			} catch {
				tags = [];
			}
			return { ...a, tags };
		})
		.filter((a) => a.tags.some((t) => topicSlug(t) === tag));

	const guest = (await getExternalArticles()).filter((a) => topicSlug(a.tag ?? '') === tag);

	return { tag: params.tag, posts, guest };
};

export const config = {
	isr: {
		// Lists of old posts, mostly read by crawlers: an hour is fresh enough.
		expiration: 3600
	}
};
