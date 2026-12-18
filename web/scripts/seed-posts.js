import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { createClient } from '@libsql/client';
import crypto from 'node:crypto';

// Setup database connection
const url = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || 'file:local.db';
const authToken = process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN;

console.log(`Connecting to database at: ${url}`);
const client = createClient({ url, authToken });

// 1. Ensure table exists
await client.execute(`
CREATE TABLE IF NOT EXISTS articles (
	id text PRIMARY KEY NOT NULL,
	slug text NOT NULL UNIQUE,
	title text NOT NULL,
	description text DEFAULT '' NOT NULL,
	content text NOT NULL,
	banner text,
	tags text DEFAULT '[]' NOT NULL,
	lang text DEFAULT 'es' NOT NULL,
	status text DEFAULT 'published' NOT NULL,
	published_at text NOT NULL,
	updated_at text,
	reading_time text,
	canonical text,
	translation_id text,
	featured integer DEFAULT 0
);
`);

// 2. Discover all posts
const postsDir = path.resolve('src/routes/blog/post');
const postFolders = fs
	.readdirSync(postsDir)
	.filter((d) => fs.existsSync(path.join(postsDir, d, '+page.svx')));

console.log(`Found ${postFolders.length} SVX articles to migrate.`);

const parsedPosts = [];

for (const slug of postFolders) {
	const filePath = path.join(postsDir, slug, '+page.svx');
	const raw = fs.readFileSync(filePath, 'utf8').trimStart();
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) continue;

	const fm = yaml.load(match[1]) || {};
	const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').trim();

	// Tags extraction
	const tagSet = new Set();
	if (Array.isArray(fm.keywords)) {
		fm.keywords.forEach((k) => tagSet.add(String(k).trim()));
	} else if (typeof fm.keywords === 'string') {
		fm.keywords.split(',').forEach((k) => tagSet.add(k.trim()));
	}
	if (fm.tag) {
		tagSet.add(String(fm.tag).trim());
	}
	const tags = Array.from(tagSet).filter(Boolean);

	// Determine language
	let lang = fm.lang;
	if (!lang) {
		const lowerTitle = (fm.title || '').toLowerCase();
		const spanishWords = [' de ', ' el ', ' la ', ' un ', ' una ', ' en ', ' con ', ' para ', ' por ', ' qué ', ' que '];
		const isSpanish = spanishWords.some((w) => lowerTitle.includes(w)) || /^[¿¡]/.test(lowerTitle);
		lang = isSpanish ? 'es' : 'en';
	}

	// Reading time calculation
	const words = body.split(/\s+/).filter(Boolean).length;
	const minutes = Math.max(1, Math.ceil(words / 200));
	const readingTime = fm.readingTime?.text || `${minutes} min read`;

	// Published date
	const publishedAt = fm.date ? new Date(fm.date).toISOString() : new Date().toISOString();

	parsedPosts.push({
		id: crypto.randomUUID(),
		slug: slug
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.replace(/\?|\¿/g, ''),
		title: String(fm.title || slug).trim(),
		description: String(fm.description || '').trim(),
		content: body,
		banner: fm.banner || null,
		tags: JSON.stringify(tags),
		lang,
		status: 'published',
		publishedAt,
		updatedAt: null,
		readingTime,
		canonical: fm.canonical || null,
		translationId: null,
		featured: Boolean(fm.featured)
	});
}

// 3. Match translation pairs (same published timestamp or matching banner)
const dateMap = new Map();
for (const post of parsedPosts) {
	const key = `${post.publishedAt}-${post.banner || 'no-banner'}`;
	if (!dateMap.has(key)) {
		dateMap.set(key, []);
	}
	dateMap.get(key).push(post);
}

let pairedCount = 0;
for (const [, group] of dateMap) {
	if (group.length > 1) {
		const sharedId = crypto.randomUUID();
		for (const post of group) {
			post.translationId = sharedId;
		}
		pairedCount += group.length;
	}
}

// 4. Insert or update in database
let inserted = 0;
for (const p of parsedPosts) {
	await client.execute({
		sql: `
			INSERT INTO articles (
				id, slug, title, description, content, banner, tags,
				lang, status, published_at, updated_at, reading_time, canonical, translation_id, featured
			) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			ON CONFLICT(slug) DO UPDATE SET
				title = excluded.title,
				description = excluded.description,
				content = excluded.content,
				banner = excluded.banner,
				tags = excluded.tags,
				lang = excluded.lang,
				published_at = excluded.published_at,
				reading_time = excluded.reading_time,
				canonical = excluded.canonical,
				translation_id = excluded.translation_id,
				featured = excluded.featured
		`,
		args: [
			p.id,
			p.slug,
			p.title,
			p.description,
			p.content,
			p.banner,
			p.tags,
			p.lang,
			p.status,
			p.publishedAt,
			p.updatedAt,
			p.readingTime,
			p.canonical,
			p.translationId,
			p.featured ? 1 : 0
		]
	});
	inserted++;
}

console.log(`\n🎉 Successfully migrated ${inserted} articles into database!`);
const esCount = parsedPosts.filter((p) => p.lang === 'es').length;
const enCount = parsedPosts.filter((p) => p.lang === 'en').length;
console.log(`- Spanish articles: ${esCount}`);
console.log(`- English articles: ${enCount}`);
console.log(`- Translation paired articles: ${pairedCount} (${pairedCount / 2} pairs)`);
