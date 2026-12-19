import { db, articles, isPublic, type Article } from '$lib/server/db/index.js';
import { eq, and, ne, desc, asc } from 'drizzle-orm';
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

	// 2. Series: position, total and neighbours among its public posts
	let series = null;
	if (article.series) {
		const parts = await db
			.select({ id: articles.id, slug: articles.slug, title: articles.title, part: articles.seriesPart })
			.from(articles)
			.where(and(eq(articles.series, article.series), isPublic()))
			.orderBy(asc(articles.seriesPart), asc(articles.publishedAt));
		// A draft being previewed isn't public yet: slot it in by its part number.
		if (!parts.some((p) => p.id === article.id)) {
			parts.push({ id: article.id, slug: article.slug, title: article.title, part: article.seriesPart });
			parts.sort((a, b) => (a.part ?? Infinity) - (b.part ?? Infinity));
		}
		const i = parts.findIndex((p) => p.id === article.id);
		const link = (p: (typeof parts)[number] | undefined) => (p ? { href: `/blog/${p.slug}`, title: p.title } : null);
		series = {
			name: article.series,
			part: i + 1,
			total: parts.length,
			prev: link(parts[i - 1]),
			next: link(parts[i + 1])
		};
	}

	// 3. Fetch related articles
	const relatedArticles = await db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			banner: articles.banner,
			lang: articles.lang,
			theme: articles.theme,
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

	// 4. Compile markdown to HTML and extract TOC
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
		series,
		relatedArticles,
		html,
		toc
	};
}
