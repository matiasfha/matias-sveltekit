import { and, asc, eq, gte, inArray, isNull } from 'drizzle-orm';
import { db, articles, isPublic } from '$lib/server/db/index.js';
import { createBroadcastDraft } from '$lib/server/kit.js';
import { youtubeId } from '$lib/youtube';
import { FEATURED_SERIES, seriesHref } from '$lib/series';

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
			youtubeUrl: articles.youtubeUrl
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

export function digestEmail(posts: Post[]) {
	const [first] = posts;
	const subject = posts.length === 1 ? first.title : `${first.title} (y ${posts.length - 1} más)`;
	const items = posts.map((p) => {
		const url = `${SITE}/blog/${p.slug}`;
		const video = youtubeId(p.youtubeUrl);
		return [
			`<h2><a href="${url}">${esc(p.title)}</a></h2>`,
			video
				? `<p><a href="https://www.youtube.com/watch?v=${video}"><img src="https://i.ytimg.com/vi/${video}/hqdefault.jpg" alt="Ver el video" width="600"></a></p>`
				: '',
			p.description ? `<p>${esc(p.description)}</p>` : '',
			`<p><a href="${url}">Leer el artículo →</a></p>`
		].join('\n');
	});
	const html = [
		'<p>Hola,</p>',
		'<p>[Escribe aquí 2–3 líneas: qué aprendiste esta semana y por qué importa.]</p>',
		...items,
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
	| { status: 'created'; broadcastId: string; subject: string; posts: { slug: string; title: string }[] }
	| { status: 'error'; message: string };

/** Builds the week's Kit draft (never sends). Posts in it are marked so next week skips them. */
export async function buildWeeklyDraft({ dryRun = false } = {}): Promise<DigestResult> {
	const posts = await pendingPosts();
	if (!posts.length) return { status: 'skipped', reason: 'No new posts this week' };
	const email = digestEmail(posts);
	const list = posts.map(({ slug, title }) => ({ slug, title }));
	if (dryRun) return { status: 'preview', subject: email.subject, posts: list };

	const result = await createBroadcastDraft(email);
	if ('message' in result) return { status: 'error', message: result.message };
	await db
		.update(articles)
		.set({ kitBroadcastId: result.id })
		.where(inArray(articles.id, posts.map((p) => p.id)));
	return { status: 'created', broadcastId: result.id, subject: email.subject, posts: list };
}
