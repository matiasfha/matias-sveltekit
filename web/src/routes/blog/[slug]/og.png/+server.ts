import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import type { RequestHandler } from './$types';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { renderOgImage } from '#lib/server/og/render.ts';
import { themeTitle } from '#lib/site.ts';

export const GET: RequestHandler = async ({ params }) => {
	const [post] = await db
		.select({ title: articles.title, theme: articles.theme, series: articles.series, era: articles.era })
		.from(articles)
		.where(and(eq(articles.slug, params.slug), isPublic()))
		.limit(1);
	if (!post) error(404, 'Not found');

	const label = post.series ? `Serie: ${post.series}` : (themeTitle(post.theme) ?? (post.era === 'archivo' ? 'Archivo' : null));
	const png = await renderOgImage({ title: post.title, label });

	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
			// Titles rarely change; a day at the edge, a week stale while it refreshes.
			'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800'
		}
	});
};
