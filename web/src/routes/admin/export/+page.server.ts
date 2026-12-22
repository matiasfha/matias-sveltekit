import type { Actions, PageServerLoad } from './$types.js';
import { db, articles } from '$lib/server/db/index.js';
import { desc } from 'drizzle-orm';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

export const load: PageServerLoad = async () => {
	const allArticles = await db
		.select({
			id: articles.id,
			slug: articles.slug,
			title: articles.title,
			lang: articles.lang,
			status: articles.status,
			publishedAt: articles.publishedAt
		})
		.from(articles)
		.orderBy(desc(articles.publishedAt));

	return {
		articlesCount: allArticles.length
	};
};

export const actions: Actions = {
	syncToDisk: async () => {
		const allArticles = await db.select().from(articles).orderBy(desc(articles.publishedAt));
		const targetDir = path.resolve('src/routes/blog/post');

		if (!fs.existsSync(targetDir)) {
			fs.mkdirSync(targetDir, { recursive: true });
		}

		let synced = 0;
		for (const article of allArticles) {
			const slug = String(article.slug);
			const folder = path.join(targetDir, slug);
			if (!fs.existsSync(folder)) {
				fs.mkdirSync(folder, { recursive: true });
			}

			let tags = [];
			try {
				tags = JSON.parse(article.tags || '[]');
			} catch {
				tags = [];
			}

			const fmData = {
				title: article.title,
				date: article.publishedAt,
				description: article.description,
				banner: article.banner || null,
				bannerCredit: article.bannerCredit || null,
				bannerCreditUrl: article.bannerCreditUrl || null,
				keywords: tags,
				lang: article.lang || 'es',
				era: article.era,
				theme: article.theme || null,
				series: article.series || null,
				seriesPart: article.seriesPart ?? null,
				status: article.status || 'published',
				canonical: article.canonical || `https://matiashernandez.dev/blog/${slug}`,
				translationId: article.translationId || null,
				featured: Boolean(article.featured),
				youtubeUrl: article.youtubeUrl || null,
				shortUrl: article.shortUrl || null
			};

			const yamlStr = yaml.dump(fmData, { lineWidth: -1 });
			const fileContent = `---\n${yamlStr}---\n\n${article.content}\n`;
			const filePath = path.join(folder, '+page.svx');
			fs.writeFileSync(filePath, fileContent, 'utf8');
			synced++;
		}

		return {
			success: true,
			syncedCount: synced
		};
	}
};
