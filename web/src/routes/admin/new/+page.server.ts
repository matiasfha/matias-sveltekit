import { redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types.js';
import { db, articles } from '$lib/server/db/index.js';
import { parseArticleForm, newPreviewToken, isSlugTaken } from '$lib/server/articleForm.js';
import crypto from 'node:crypto';

export const load: PageServerLoad = async () => {
	return {
		article: {
			title: '',
			slug: '',
			description: '',
			content: '',
			banner: '',
			bannerCredit: '',
			bannerCreditUrl: '',
			lang: 'es' as const,
			era: 'actual' as const,
			theme: '',
			series: '',
			seriesPart: null,
			status: 'draft' as const,
			tags: [] as string[],
			translationId: '',
			featured: false,
			youtubeUrl: '',
			shortUrl: '',
			publishedAt: new Date().toISOString(),
			previewToken: null,
			kitBroadcastId: null
		}
	};
};

export const actions: Actions = {
	save: async ({ request }) => {
		const parsed = parseArticleForm(await request.formData());
		if ('error' in parsed) return parsed.error;

		const id = crypto.randomUUID();
		try {
			await db.insert(articles).values({ id, previewToken: newPreviewToken(), ...parsed.values });
		} catch (e) {
			if (isSlugTaken(e)) return fail(400, { message: 'Another article already uses that slug' });
			throw e;
		}

		redirect(303, `/admin/edit/${id}?created=1`);
	}
};
