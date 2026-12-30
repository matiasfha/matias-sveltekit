import { db, articles, isPublic, type Article } from '#lib/server/db/index.js';
import { eq, and, ne, asc } from 'drizzle-orm';
import { renderMarkdown } from '#lib/server/renderMarkdown.js';
import { rankRelated } from '#lib/article.ts';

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

	// 2. Series: every public part, plus the date of the next scheduled one
	let series = null;
	if (article.series) {
		const now = new Date().toISOString();
		const rows = await db
			.select({
				id: articles.id,
				slug: articles.slug,
				title: articles.title,
				part: articles.seriesPart,
				publishedAt: articles.publishedAt
			})
			.from(articles)
			.where(and(eq(articles.series, article.series), eq(articles.status, 'published')))
			.orderBy(asc(articles.seriesPart), asc(articles.publishedAt));
		// The preview of a draft or scheduled post shows it in its place among the public ones.
		const parts = rows.filter((p) => p.publishedAt <= now || p.id === article.id);
		if (!parts.some((p) => p.id === article.id)) {
			parts.push({ ...article, part: article.seriesPart });
			parts.sort((a, b) => (a.part ?? Infinity) - (b.part ?? Infinity));
		}
		const i = parts.findIndex((p) => p.id === article.id);
		// Only the date goes out: titles of scheduled posts stay private.
		const upcoming = rows.find((p) => p.publishedAt > now && p.id !== article.id);
		series = {
			name: article.series,
			part: article.seriesPart ?? i + 1,
			parts: parts.map((p, n) => ({
				slug: p.slug,
				title: p.title,
				part: p.part ?? n + 1,
				current: p.id === article.id
			})),
			upcoming: upcoming ? { part: upcoming.part, publishedAt: upcoming.publishedAt } : null
		};
	}

	// 3. Related articles by series, theme and tags. The series block already lists its own parts.
	const tags = parseTags(article.tags);
	const candidates = await db
		.select({
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			theme: articles.theme,
			series: articles.series,
			era: articles.era,
			publishedAt: articles.publishedAt,
			tags: articles.tags
		})
		.from(articles)
		.where(and(ne(articles.id, article.id), eq(articles.lang, article.lang), isPublic()));
	const relatedArticles = rankRelated(
		{ tags, theme: article.theme, series: article.series },
		candidates
			.filter((c) => !article.series || c.series !== article.series)
			.map((c) => ({ ...c, tags: parseTags(c.tags) }))
	).map(({ slug, title, description, publishedAt }) => ({ slug, title, description, publishedAt }));

	// 4. Compile markdown to HTML and extract TOC
	const { html, toc } = await renderMarkdown(article.content, article.title);

	// The page gets the HTML: the raw text would double its weight, and the internal fields stay on the server.
	const { content: _content, previewToken: _token, kitBroadcastId: _broadcast, ...publicFields } = article;

	return {
		article: {
			...publicFields,
			tags
		},
		translation,
		series,
		relatedArticles,
		html,
		toc
	};
}

function parseTags(raw: string | null): string[] {
	try {
		return JSON.parse(raw || '[]');
	} catch {
		return [];
	}
}
