import { and, asc, eq, gte, inArray, isNull } from 'drizzle-orm';
import { db, articles, isPublic } from '#lib/server/db/index.js';
import { createBroadcastDraft, deleteBroadcastDraft } from '#lib/server/kit.js';
import { youtubeId } from '#lib/youtube.ts';
import { FEATURED_SERIES, seriesHref } from '#lib/series.ts';

const SITE = 'https://matiashernandez.dev';
/** Look back a little past a week so a late or re-run job doesn't miss a post. */
const WINDOW_DAYS = 10;

const esc = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Current Spanish posts that went public recently and aren't in any Kit draft yet. */
export async function pendingPosts() {
	const since = new Date(Date.now() - WINDOW_DAYS * 864e5).toISOString();
	return db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			youtubeUrl: articles.youtubeUrl,
			shortUrl: articles.shortUrl
		})
		.from(articles)
		.where(
			and(
				isPublic(),
				eq(articles.era, 'actual'),
				eq(articles.lang, 'es'),
				gte(articles.publishedAt, since),
				isNull(articles.kitBroadcastId)
			)
		)
		.orderBy(asc(articles.publishedAt));
}

type Post = Awaited<ReturnType<typeof pendingPosts>>[number];

/** A Short that isn't embedded in any of the week's posts. */
export type ExtraShort = { title: string; url: string };

const thumb = (id: string, href: string) =>
	`<p><a href="${href}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="Ver el video" width="600"></a></p>`;

export function digestEmail(posts: Post[], shorts: ExtraShort[] = [], intro: string[] = []) {
	const [first] = posts;
	const subject = posts.length === 1 ? first.title : `${first.title} (y ${posts.length - 1} más)`;
	const items = posts.map((p) => {
		const url = `${SITE}/blog/${p.slug}`;
		const long = youtubeId(p.youtubeUrl);
		const short = youtubeId(p.shortUrl);
		return [
			`<h2><a href="${url}">${esc(p.title)}</a></h2>`,
			long
				? thumb(long, `https://www.youtube.com/watch?v=${long}`)
				: short
					? thumb(short, `https://www.youtube.com/shorts/${short}`)
					: '',
			p.description ? `<p>${esc(p.description)}</p>` : '',
			`<p><a href="${url}">Leer el artículo →</a></p>`
		].join('\n');
	});
	const extras = shorts.flatMap((s) => {
		const id = youtubeId(s.url);
		if (!id) return [];
		const href = `https://www.youtube.com/shorts/${id}`;
		return [`<h3><a href="${href}">${esc(s.title)}</a></h3>`, thumb(id, href)];
	});
	const opening = intro.length
		? intro
		: [
				posts.length === 1
					? 'Esta semana publiqué un artículo nuevo.'
					: `Esta semana publiqué ${posts.length} artículos nuevos.`
			];
	const html = [
		'<p>Hola,</p>',
		...opening.map((p) => `<p>${esc(p)}</p>`),
		...items,
		...(extras.length ? ['<h2>También en video</h2>', ...extras] : []),
		'<hr>',
		`<p>¿Recién llegas? Empieza por la serie <a href="${SITE}${seriesHref(FEATURED_SERIES)}">${esc(FEATURED_SERIES)}</a>.</p>`,
		'<p>¿Qué te gustaría que cubra? Responde este correo, los leo todos.</p>',
		'<p>Matías</p>'
	].join('\n');
	return { subject, previewText: first.description || first.title, html };
}

export type DigestResult =
	| { status: 'skipped'; reason: string }
	| { status: 'preview'; subject: string; posts: { slug: string; title: string }[] }
	| { status: 'created'; broadcastId: string; sendAt: string | null; subject: string; posts: { slug: string; title: string }[] }
	| { status: 'error'; message: string };

/**
 * Builds the week's email in Kit: a draft, or scheduled when `sendAt` is given.
 * Posts in it are marked so next week skips them.
 */
export async function buildWeeklyDraft({
	dryRun = false,
	shorts = [],
	intro = [],
	sendAt = null
}: { dryRun?: boolean; shorts?: ExtraShort[]; intro?: string[]; sendAt?: string | null } = {}): Promise<DigestResult> {
	const posts = await pendingPosts();
	if (!posts.length) return { status: 'skipped', reason: 'No new posts this week' };
	const email = digestEmail(posts, shorts, intro);
	const list = posts.map(({ slug, title }) => ({ slug, title }));
	if (dryRun) return { status: 'preview', subject: email.subject, posts: list };

	const result = await createBroadcastDraft({ ...email, sendAt });
	if ('message' in result) return { status: 'error', message: result.message };
	await db
		.update(articles)
		.set({ kitBroadcastId: result.id })
		.where(inArray(articles.id, posts.map((p) => p.id)));
	return { status: 'created', broadcastId: result.id, sendAt, subject: email.subject, posts: list };
}

/** Creates a test draft in Kit and deletes it, to prove the key and permissions work. Marks no post. */
export async function checkKit(): Promise<{ status: 'ok' | 'error'; message: string }> {
	const result = await createBroadcastDraft({
		subject: '[PRUEBA] Borrador automático, se puede borrar',
		previewText: 'Prueba de conexión',
		html: '<p>Prueba de conexión. No enviar.</p>'
	});
	if ('message' in result) return { status: 'error', message: result.message };
	const deleted = await deleteBroadcastDraft(result.id);
	return { status: 'ok', message: deleted ? 'Test draft created and deleted' : `Test draft ${result.id} created but not deleted` };
}
