import { db, articles, isPublic, type Article } from '$lib/server/db/index.js';
import { eq, and, ne, desc } from 'drizzle-orm';
import { renderMarkdown } from '$lib/server/renderMarkdown.js';

/** Everything the article page needs, shared by /blog/[slug] and the draft preview route. */
export async function loadArticlePage(article: Article) {
	// 1. Check for bilingual translation pairing
	let translation = null;
	if (article.translationId) {
		[translation = null] = await db
			.select({
				id: articles.id,
				slug: articles.slug,
				title: articles.title,
				lang: articles.lang
			})
			.from(articles)
			.where(
				and(
					eq(articles.translationId, article.translationId),
					ne(articles.id, article.id),
					isPublic()
				)
			)
			.limit(1);
	}

	// 2. Fetch related articles
	const relatedArticles = await db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			banner: articles.banner,
			lang: articles.lang,
			readingTime: articles.readingTime,
			publishedAt: articles.publishedAt,
			tags: articles.tags,
			youtubeUrl: articles.youtubeUrl
		})
		.from(articles)
		.where(
			and(
				ne(articles.id, article.id),
				eq(articles.lang, article.lang),
				isPublic()
			)
		)
		.orderBy(desc(articles.publishedAt))
		.limit(3);

	// 3. Compile markdown to HTML and extract TOC
	const { html, toc } = await renderMarkdown(article.content);

	let parsedTags: string[] = [];
	try {
		parsedTags = JSON.parse(article.tags || '[]');
	} catch {
		parsedTags = [];
	}

	return {
		article: {
			...article,
			tags: parsedTags
		},
		translation,
		relatedArticles,
		html,
		toc
	};
}
