import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || 'file:local.db';
const authToken = process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN;

console.log(`Connecting to database at: ${url}`);
const client = createClient({ url, authToken });

async function exportMarkdown() {
	const rs = await client.execute('SELECT * FROM articles ORDER BY published_at DESC');
	const articles = rs.rows;
	console.log(`Found ${articles.length} articles in database to export.`);

	const targetDir = path.resolve('src/routes/blog/post');
	if (!fs.existsSync(targetDir)) {
		fs.mkdirSync(targetDir, { recursive: true });
	}

	let exported = 0;
	for (const article of articles) {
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
			date: article.published_at,
			description: article.description,
			banner: article.banner || null,
			keywords: tags,
			lang: article.lang || 'es',
			status: article.status || 'published',
			canonical: article.canonical || `https://matiashernandez.dev/blog/${slug}`,
			translationId: article.translation_id || null,
			featured: Boolean(article.featured)
		};

		const yamlStr = yaml.dump(fmData, { lineWidth: -1 });
		const fileContent = `---\n${yamlStr}---\n\n${article.content}\n`;

		const filePath = path.join(folder, '+page.svx');
		fs.writeFileSync(filePath, fileContent, 'utf8');
		exported++;
	}

	console.log(`✓ Successfully exported ${exported} articles to ${targetDir}`);
}

exportMarkdown().catch((err) => {
	console.error('Export error:', err);
	process.exit(1);
});
