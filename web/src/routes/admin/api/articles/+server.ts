import { error } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import crypto from 'node:crypto';
import { db, articles } from '#lib/server/db/index.js';
import { isSlugTaken, newPreviewToken, readingTimeFor } from '#lib/server/articleForm.js';
import { articleUrls, parseArticleJson, type ArticleFields } from '#lib/server/publishApi.ts';
import type { RequestHandler } from './$types';

// Publishing API for agents. Auth: Bearer PUBLISH_TOKEN or an admin session (hooks.server.ts).
// POST upserts by slug; PATCH updates only the fields sent (e.g. youtubeUrl once the Short is up).

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function readBody(request: Request) {
	const body = await request.json().catch(() => null);
	if (!body || typeof body !== 'object' || Array.isArray(body)) error(400, 'Body must be a JSON object');
	const slug = typeof body.slug === 'string' ? body.slug.trim() : '';
	if (!SLUG.test(slug)) error(400, 'slug must be lowercase words separated by dashes');
	const parsed = parseArticleJson(body);
	if ('errors' in parsed) error(400, parsed.errors.join('. '));
	return { slug, fields: parsed.fields };
}

function withDerived(fields: ArticleFields) {
	return {
		...fields,
		...(fields.content !== undefined ? { readingTime: readingTimeFor(fields.content) } : {}),
		...(fields.series === null ? { seriesPart: null } : {}),
		updatedAt: new Date().toISOString()
	};
}

async function findBySlug(slug: string) {
	const [row = null] = await db.select().from(articles).where(eq(articles.slug, slug)).limit(1);
	return row;
}

function reply(row: { id: string; slug: string; status: string; publishedAt: string; previewToken: string | null }, created: boolean) {
	return Response.json(
		{ id: row.id, slug: row.slug, status: row.status, publishedAt: row.publishedAt, created, ...articleUrls(row.slug, row.previewToken) },
		{ status: created ? 201 : 200 }
	);
}

export const POST: RequestHandler = async ({ request }) => {
	const { slug, fields } = await readBody(request);
	const existing = await findBySlug(slug);

	if (existing) {
		const previewToken = existing.previewToken ?? newPreviewToken();
		const [row] = await db
			.update(articles)
			.set({ ...withDerived(fields), previewToken })
			.where(eq(articles.id, existing.id))
			.returning();
		return reply(row, false);
	}

	if (!fields.title) error(400, 'title is required for a new article');
	if (!fields.content?.trim()) error(400, 'content is required for a new article');
	try {
		const [row] = await db
			.insert(articles)
			.values({
				id: crypto.randomUUID(),
				slug,
				era: 'actual',
				status: 'draft',
				publishedAt: new Date().toISOString(),
				previewToken: newPreviewToken(),
				...withDerived(fields),
				title: fields.title,
				content: fields.content
			})
			.returning();
		return reply(row, true);
	} catch (e) {
		if (isSlugTaken(e)) error(409, 'Another article already uses that slug');
		throw e;
	}
};

export const PATCH: RequestHandler = async ({ request }) => {
	const { slug, fields } = await readBody(request);
	const existing = await findBySlug(slug);
	if (!existing) error(404, `No article with slug ${slug}`);
	if (!Object.keys(fields).length) error(400, 'Nothing to update');
	const [row] = await db.update(articles).set(withDerived(fields)).where(eq(articles.id, existing.id)).returning();
	return reply(row, false);
};
