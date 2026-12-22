import { error, redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types.js';
import { env } from '$env/dynamic/private';
import { db, articles } from '$lib/server/db/index.js';
import { eq } from 'drizzle-orm';
import { parseArticleForm, newPreviewToken, isSlugTaken } from '$lib/server/articleForm.js';
import { renderMarkdown } from '$lib/server/renderMarkdown.js';
import { createBroadcastDraft } from '$lib/server/kit.js';
import { youtubeId } from '$lib/youtube';

const SITE = 'https://matiashernandez.dev';

async function getArticle(id: string) {
	const [article] = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
	if (!article) error(404, { message: 'Article not found' });
	return article;
}

export const load: PageServerLoad = async ({ params }) => {
	let article = await getArticle(params.id);

	// Older imported articles have no preview link yet.
	if (!article.previewToken) {
		const previewToken = newPreviewToken();
		await db.update(articles).set({ previewToken }).where(eq(articles.id, article.id));
		article = { ...article, previewToken };
	}

	let tags: string[] = [];
	try {
		tags = JSON.parse(article.tags || '[]');
	} catch {
		tags = [];
	}

	return {
		article: {
			...article,
			tags,
			banner: article.banner || '',
			bannerCredit: article.bannerCredit || '',
			bannerCreditUrl: article.bannerCreditUrl || '',
			translationId: article.translationId || '',
			youtubeUrl: article.youtubeUrl || '',
			shortUrl: article.shortUrl || ''
		},
		kitConfigured: !!env.KIT_API_KEY
	};
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const parsed = parseArticleForm(await request.formData());
		if ('error' in parsed) return parsed.error;

		try {
			await db.update(articles).set(parsed.values).where(eq(articles.id, params.id));
		} catch (e) {
			if (isSlugTaken(e)) return fail(400, { message: 'Another article already uses that slug' });
			throw e;
		}
		return { saved: true };
	},

	kitDraft: async ({ params }) => {
		const article = await getArticle(params.id);
		const { html } = await renderMarkdown(article.content);
		const postUrl = `${SITE}/blog/${article.slug}`;
		const videoId = youtubeId(article.youtubeUrl);

		// Emails need absolute links and images.
		const body = html.replace(/(src|href)="\/(?!\/)/g, `$1="${SITE}/`);
		const email = [
			videoId
				? `<p><a href="https://www.youtube.com/watch?v=${videoId}"><img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" alt="Ver el video" width="600"></a></p>`
				: '',
			body,
			`<hr><p><a href="${postUrl}">Leer en el sitio →</a></p>`
		].join('\n');

		const result = await createBroadcastDraft({
			subject: article.title,
			previewText: article.description,
			html: email
		});
		if ('message' in result) return fail(502, { message: `Could not create the Kit draft: ${result.message}` });

		await db.update(articles).set({ kitBroadcastId: result.id }).where(eq(articles.id, article.id));
		return { kitDraft: true };
	},

	delete: async ({ params }) => {
		await db.delete(articles).where(eq(articles.id, params.id));
		redirect(303, '/admin');
	}
};
