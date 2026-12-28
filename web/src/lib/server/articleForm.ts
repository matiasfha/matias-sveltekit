import { fail } from '@sveltejs/kit';
import { THEMES } from '#lib/site.ts';
import crypto from 'node:crypto';
import { youtubeId } from '#lib/youtube.ts';

export function newPreviewToken() {
	return crypto.randomBytes(24).toString('base64url');
}

export function readingTimeFor(content: string) {
	const words = content.trim().split(/\s+/).filter(Boolean).length;
	return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

/** Validates the editor form shared by "new" and "edit". Returns the values or a fail() to return. */
export function parseArticleForm(data: FormData) {
	const str = (key: string) => String(data.get(key) ?? '').trim();

	const title = str('title');
	const slug = str('slug');
	const content = String(data.get('content') ?? '');
	const youtubeUrl = str('youtubeUrl') || null;
	const shortUrl = str('shortUrl') || null;
	const publishedAtRaw = str('publishedAt');
	const publishedAt = publishedAtRaw ? new Date(publishedAtRaw) : new Date();

	const errors: string[] = [];
	if (!title) errors.push('Title is required');
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.push('Slug must be lowercase words separated by dashes');
	if (!content.trim()) errors.push('Content is required');
	if (Number.isNaN(publishedAt.getTime())) errors.push('Publish date is not valid');
	if (youtubeUrl && !youtubeId(youtubeUrl)) errors.push('That YouTube link is not valid');
	if (shortUrl && !youtubeId(shortUrl)) errors.push('That YouTube Short link is not valid');
	if (errors.length) return { error: fail(400, { message: errors.join('. ') }) } as const;

	const status = str('status') === 'published' ? 'published' : 'draft';
	const lang = str('lang') === 'en' ? 'en' : 'es';
	const era = str('era') === 'archivo' ? 'archivo' : 'actual';
	const series = str('series') || null;
	const partNum = Number.parseInt(str('seriesPart'), 10);
	const seriesPart = series && partNum > 0 ? partNum : null;
	const theme = THEMES.some((t) => t.slug === str('theme')) ? str('theme') : null;

	return {
		values: {
			title,
			slug,
			description: str('description'),
			content,
			banner: str('banner') || null,
			bannerCredit: (str('banner') && str('bannerCredit')) || null,
			bannerCreditUrl: (str('banner') && str('bannerCreditUrl')) || null,
			lang,
			era,
			theme,
			series,
			seriesPart,
			status,
			tags: JSON.stringify(
				str('tags')
					.split(',')
					.map((t) => t.trim())
					.filter(Boolean)
			),
			translationId: str('translationId') || null,
			featured: data.get('featured') === 'on',
			youtubeUrl,
			shortUrl,
			publishedAt: publishedAt.toISOString(),
			readingTime: readingTimeFor(content),
			updatedAt: new Date().toISOString()
		}
	} as const;
}

/** Postgres unique violation on the slug → friendly message. */
export function isSlugTaken(e: unknown) {
	const err = e as { code?: string; cause?: { code?: string } };
	return err?.code === '23505' || err?.cause?.code === '23505';
}
