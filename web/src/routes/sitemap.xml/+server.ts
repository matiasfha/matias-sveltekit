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
			publishedAt: articles.publishedAt,
			updatedAt: articles.updatedAt
		})
		.from(articles)
		.where(isPublic())
		.orderBy(desc(articles.publishedAt));

	// Posts whose canonical URL lives on another site (cross-posts) are left to that site.
	const own = posts.filter((p) => !p.canonical || p.canonical.includes('matiashernandez.dev'));

	const pages = [
		...basePages,
		...(newsletterEnabled() ? ['newsletter'] : []),
		...(PRODUCTS_LIVE ? PRODUCTS.map((p) => `cursos/${p.slug}`) : []),
		seriesHref(FEATURED_SERIES).slice(1)
	];

	const urls = [
		...pages.map((page) => `<url><loc>${SITE}/${page}</loc></url>`),
		...own.map(
			(p) =>
				`<url><loc>${SITE}/blog/${escape(p.slug)}</loc><lastmod>${(p.updatedAt ?? p.publishedAt).slice(0, 10)}</lastmod></url>`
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
