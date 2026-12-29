import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types.js';
import { db, articles } from '#lib/server/db/index.js';
import { desc, eq } from 'drizzle-orm';
import { weeklyNumbers } from '#lib/server/metrics.ts';
import { postVisits, siteAnalytics, UMAMI_DASHBOARD_URL } from '#lib/server/analytics.ts';

export const load: PageServerLoad = async () => {
	const allArticles = await db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			description: articles.description,
			banner: articles.banner,
			lang: articles.lang,
			status: articles.status,
			publishedAt: articles.publishedAt,
			updatedAt: articles.updatedAt,
			featured: articles.featured,
			tags: articles.tags
		})
		.from(articles)
		.orderBy(desc(articles.publishedAt));

	return {
		// Streamed: external APIs must not hold up the article list.
		numbers: weeklyNumbers(),
		visits: postVisits(),
		analytics: siteAnalytics(),
		umamiUrl: UMAMI_DASHBOARD_URL,
		articles: allArticles.map((a) => {
			let tagsList: string[] = [];
			try {
				tagsList = JSON.parse(a.tags || '[]');
			} catch {
				tagsList = [];
			}
			return {
				...a,
				tags: tagsList
			};
		})
	};
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const data = await request.formData();
		const id = String(data.get('id'));

		if (!id) {
			return fail(400, { message: 'Missing article ID' });
		}

		await db.delete(articles).where(eq(articles.id, id));
		return { success: true };
	},

	toggleStatus: async ({ request }) => {
		const data = await request.formData();
		const id = String(data.get('id'));
		const currentStatus = String(data.get('currentStatus'));

		if (!id) {
			return fail(400, { message: 'Missing article ID' });
		}

		const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
		await db
			.update(articles)
			.set({ status: nextStatus, updatedAt: new Date().toISOString() })
			.where(eq(articles.id, id));

		return { success: true, status: nextStatus };
	}
};
