import { PRODUCTS, PRODUCTS_LIVE } from '#lib/products.ts';
import { FEATURED_SERIES, seriesHref } from '#lib/series.ts';
import type { RequestHandler } from './$types';
import { desc } from 'drizzle-orm';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { newsletterEnabled } from '#lib/server/kit.ts';

const SITE = 'https://matiashernandez.dev';

const basePages = ['', 'blog', 'blog/archivo', 'trabaja-conmigo', 'escaner-ley-21719', 'skills', 'cursos', 'links', 'sobre-mi', 'uses', 'privacidad'];

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: RequestHandler = async () => {
	const posts = await db
		.select({
			slug: articles.slug,
			canonical: articles.canonical,
			era: articles.era,
			series: articles.series,
			publishedAt: articles.publishedAt,
			updatedAt: articles.updatedAt
		})
		.from(articles)
		.where(isPublic())
		.orderBy(desc(articles.publishedAt));

	// Posts whose canonical URL lives on another site (cross-posts) are left to that site.
	const own = posts.filter((p) => !p.canonical || p.canonical.includes('matiashernandez.dev'));

	// Lists change when one of their posts does; other pages carry no date rather than a made-up one.
	const day = (p: (typeof posts)[number]) => (p.updatedAt ?? p.publishedAt).slice(0, 10);
	const latest = (list: typeof posts) => list.map(day).sort().at(-1);
	const current = latest(posts.filter((p) => p.era === 'actual'));
	const seriesPath = seriesHref(FEATURED_SERIES).slice(1);
	const changed: Record<string, string | undefined> = {
		'': current,
		blog: current,
		'blog/archivo': latest(posts.filter((p) => p.era === 'archivo')),
		[seriesPath]: latest(posts.filter((p) => p.series === FEATURED_SERIES))
	};
	const lastmod = (date?: string) => (date ? `<lastmod>${date}</lastmod>` : '');

	const pages = [
		...basePages,
		...(newsletterEnabled() ? ['newsletter'] : []),
		...(PRODUCTS_LIVE ? PRODUCTS.map((p) => `cursos/${p.slug}`) : []),
		seriesPath
	];

	const urls = [
		...pages.map((page) => `<url><loc>${SITE}/${page}</loc>${lastmod(changed[page])}</url>`),
		...own.map(
			(p) =>
				`<url><loc>${SITE}/blog/${escape(p.slug)}</loc>${lastmod(day(p))}</url>`
		)
	];

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`,
		{
			headers: {
				'Content-Type': 'application/xml',
				'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
			}
		}
	);
};
