import type { RequestHandler } from './$types';
import { Feed } from 'feed';
import { sub } from 'date-fns';
import z from 'zod';
import { and, desc, eq, gte } from 'drizzle-orm';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import { renderMarkdown } from '$lib/server/renderMarkdown.js';

const SITE = 'https://matiashernandez.dev';
const MAX_ITEMS = 30;

const LimitOptions = z.enum(['none', 'day', 'week', 'month']);
const LangOptions = z.enum(['es', 'en', 'all']);

function limitDate(limit: z.infer<typeof LimitOptions>) {
	const now = new Date();
	if (limit === 'day') return sub(now, { days: 1 });
	if (limit === 'week') return sub(now, { weeks: 1 });
	if (limit === 'month') return sub(now, { months: 1 });
	return null;
}

// ?lang=es|en|all (default es) · ?limit=day|week|month|none (default none)
export const GET: RequestHandler = async ({ url }) => {
	const lang = LangOptions.catch('es').parse(url.searchParams.get('lang') ?? 'es');
	const since = limitDate(LimitOptions.catch('none').parse(url.searchParams.get('limit') ?? 'none'));

	const posts = await db
		.select()
		.from(articles)
		.where(
			and(
				isPublic(),
				// Current posts only; the archive has no feed.
				eq(articles.era, 'actual'),
				lang === 'all' ? undefined : eq(articles.lang, lang),
				since ? gte(articles.publishedAt, since.toISOString()) : undefined
			)
		)
		.orderBy(desc(articles.publishedAt))
		.limit(MAX_ITEMS);

	const feed = new Feed({
		title: 'Matías Hernández',
		description: 'Ingeniería AI-native para equipos de software en LatAm: agentes en producción, fundamentos y construir en público.',
		id: SITE,
		link: SITE,
		language: lang === 'en' ? 'en' : 'es',
		feedLinks: { rss2: `${SITE}/rss.xml` },
		copyright: `© ${new Date().getFullYear()} Matías Hernández`,
		author: { name: 'Matías Hernández', link: SITE },
		favicon: `${SITE}/favicon.png`
	});

	for (const post of posts) {
		const link = `${SITE}/blog/${post.slug}`;
		const { html } = await renderMarkdown(post.content);
		// Feed readers need absolute URLs.
		const content = html.replace(/(src|href)="\/(?!\/)/g, `$1="${SITE}/`);
		feed.addItem({
			id: link,
			link,
			title: post.title,
			date: new Date(post.publishedAt),
			description: post.description,
			image: post.banner ?? undefined,
			content,
			author: [{ name: 'Matías Hernández', link: SITE }]
		});
	}

	return new Response(feed.rss2(), {
		headers: {
			'Content-Type': 'application/rss+xml; charset=UTF-8',
			// Short cache so new and scheduled posts reach readers quickly.
			'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600'
		}
	});
};
