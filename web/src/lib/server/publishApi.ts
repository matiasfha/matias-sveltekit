import crypto from 'node:crypto';
import { env } from '$env/dynamic/private';
import { THEMES } from '$lib/site';
import { youtubeId } from '$lib/youtube';

const SITE = 'https://matiashernandez.dev';

/** Paths an agent may call with `Authorization: Bearer <PUBLISH_TOKEN>` instead of the GitHub login. */
export const PUBLISH_API_PATHS = ['/admin/api/articles', '/admin/api/upload', '/admin/api/newsletter/weekly', '/admin/api/covers'];

/** Constant-time check of the bearer token. False when PUBLISH_TOKEN is unset, so the API stays closed. */
export function hasPublishToken(request: Request) {
	const expected = env.PUBLISH_TOKEN?.trim();
	const header = request.headers.get('authorization') ?? '';
	if (!expected || !header.startsWith('Bearer ')) return false;
	// Hash both so the comparison is constant-time whatever the lengths.
	const digest = (v: string) => new Uint8Array(crypto.createHash('sha256').update(v).digest());
	return crypto.timingSafeEqual(digest(header.slice(7).trim()), digest(expected));
}

export const articleUrls = (slug: string, previewToken: string | null) => ({
	url: `${SITE}/blog/${slug}`,
	previewUrl: previewToken ? `${SITE}/preview/${previewToken}` : null
});

type Input = Record<string, unknown>;
export type ArticleFields = Partial<{
	title: string;
	description: string;
	content: string;
	tags: string;
	theme: string | null;
	series: string | null;
	seriesPart: number | null;
	status: 'draft' | 'published';
	publishedAt: string;
	youtubeUrl: string | null;
	shortUrl: string | null;
	banner: string | null;
	bannerCredit: string | null;
	bannerCreditUrl: string | null;
	lang: 'es' | 'en';
}>;

/**
 * Validates the JSON body. Only keys present in the body are returned, so PATCH and
 * an upsert of an existing post leave the other fields alone.
 */
export function parseArticleJson(body: Input): { fields: ArticleFields } | { errors: string[] } {
	const errors: string[] = [];
	const fields: ArticleFields = {};
	const has = (k: string) => Object.prototype.hasOwnProperty.call(body, k);
	const text = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim() : null);

	for (const k of ['title', 'description', 'content'] as const) {
		if (!has(k)) continue;
		if (typeof body[k] !== 'string') errors.push(`${k} must be a string`);
		else fields[k] = k === 'content' ? (body[k] as string) : text(k)!;
	}
	if (has('tags')) {
		const tags = body.tags;
		if (!Array.isArray(tags) || !tags.every((t) => typeof t === 'string')) errors.push('tags must be an array of strings');
		else fields.tags = JSON.stringify(tags.map((t) => t.trim()).filter(Boolean));
	}
	if (has('theme')) {
		const t = text('theme') || null;
		if (t && !THEMES.some((x) => x.slug === t)) errors.push(`theme must be one of ${THEMES.map((x) => x.slug).join(', ')}`);
		else fields.theme = t;
	}
	if (has('series')) fields.series = text('series') || null;
	if (has('seriesPart')) {
		const n = body.seriesPart;
		if (n !== null && !(Number.isInteger(n) && (n as number) > 0)) errors.push('seriesPart must be a positive integer or null');
		else fields.seriesPart = n as number | null;
	}
	if (has('status')) {
		if (body.status !== 'draft' && body.status !== 'published') errors.push('status must be draft or published');
		else fields.status = body.status;
	}
	if (has('lang')) {
		if (body.lang !== 'es' && body.lang !== 'en') errors.push('lang must be es or en');
		else fields.lang = body.lang;
	}
	if (has('publishedAt')) {
		const d = new Date(String(body.publishedAt));
		if (Number.isNaN(d.getTime())) errors.push('publishedAt must be an ISO date');
		else fields.publishedAt = d.toISOString();
	}
	for (const k of ['youtubeUrl', 'shortUrl'] as const) {
		if (!has(k)) continue;
		const v = text(k) || null;
		if (v && !youtubeId(v)) errors.push(`${k} is not a YouTube link`);
		else fields[k] = v;
	}
	for (const k of ['banner', 'bannerCreditUrl'] as const) {
		if (!has(k)) continue;
		const v = text(k) || null;
		if (v && !/^https:\/\/\S+$/.test(v)) errors.push(`${k} must be an https URL`);
		else fields[k] = v;
	}
	if (has('bannerCredit')) fields.bannerCredit = text('bannerCredit') || null;
	return errors.length ? { errors } : { fields };
}
