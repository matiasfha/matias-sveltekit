import { error } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db, articles } from '#lib/server/db/index.js';
import { coverFromPhoto, searchCovers } from '#lib/server/unsplash.ts';
import type { RequestHandler } from './$types';

// Cover photos from Unsplash for the publishing agent (Bearer PUBLISH_TOKEN) and the editor.
// GET ?q=…&perPage=12 → candidates to look at. POST {slug, photoId} → sets the post's cover and credit.
export const GET: RequestHandler = async ({ url }) => {
	const q = url.searchParams.get('q')?.trim();
	if (!q) error(400, 'q is required');
	const r = await searchCovers(q, Number(url.searchParams.get('perPage')) || 12);
	if (r.ok === false) error(502, r.message);
	return Response.json({ photos: r.photos });
};

export const POST: RequestHandler = async ({ request }) => {
	const body = (await request.json().catch(() => null)) as { slug?: unknown; photoId?: unknown } | null;
	if (typeof body?.slug !== 'string' || typeof body?.photoId !== 'string') error(400, 'slug and photoId are required');
	const [article] = await db.select({ id: articles.id }).from(articles).where(eq(articles.slug, body.slug)).limit(1);
	if (!article) error(404, 'No article with that slug');
	const r = await coverFromPhoto(body.photoId);
	if (r.ok === false) error(502, r.message);
	await db.update(articles).set({ ...r.fields, updatedAt: new Date().toISOString() }).where(eq(articles.id, article.id));
	return Response.json({ slug: body.slug, ...r.fields });
};
