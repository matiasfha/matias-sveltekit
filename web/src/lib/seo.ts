// Structured data (schema.org). Google reads it as JSON-LD in the page head.
import { SOCIAL } from '#lib/site.ts';

export const SITE_URL = 'https://matiashernandez.dev';
const PERSON_ID = `${SITE_URL}/#matias`;

type Json = Record<string, unknown>;

/** Safe inside a <script>: a "</script>" in a title can't close the tag. */
export const jsonLdScript = (data: Json) =>
	`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</` + 'script>';

const SITE_NAME = ' | Matías Hernández';

/** <title>: the site name goes only when both fit in what Google shows (about 60 characters). */
export const metaTitle = (title: string) =>
	title.length + SITE_NAME.length <= 60 ? title + SITE_NAME : title;

/** Meta description of at most `max` characters, cut at the end of a sentence or, failing that, of a word. */
export function metaDescription(text: string, max = 160) {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (clean.length <= max) return clean;
	const head = clean.slice(0, max);
	const sentence = Math.max(...['. ', '? ', '! '].map((end) => head.lastIndexOf(end)));
	if (sentence >= 70) return head.slice(0, sentence + 1);
	return `${head.slice(0, head.lastIndexOf(' ', max - 1)).replace(/[\s,;:.]+$/, '')}…`;
}

/** Cross-posts keep their original home (egghead, dev.to…); everything else is canonical here. */
export function canonicalFor(slug: string, canonical?: string | null) {
	const own = `${SITE_URL}/blog/${slug}`;
	if (!canonical) return own;
	try {
		const url = new URL(canonical);
		return /(^|\.)matiashernandez\.dev$/.test(url.hostname) ? own : url.href;
	} catch {
		return own;
	}
}

const person = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: 'Matías Hernández',
	url: `${SITE_URL}/sobre-mi`,
	image: `${SITE_URL}/me-optimized.png`,
	jobTitle: 'Software engineer',
	sameAs: Object.values(SOCIAL)
};

export const homeJsonLd = (): Json => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			url: SITE_URL,
			name: 'Matías Hernández',
			inLanguage: 'es',
			publisher: { '@id': PERSON_ID }
		},
		person
	]
});

const breadcrumbs = (items: { name: string; path: string }[]): Json => ({
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name: item.name,
		item: `${SITE_URL}${item.path}`
	}))
});

export function articleJsonLd(post: {
	slug: string;
	title: string;
	description: string;
	lang: string;
	era: string;
	tags: string[];
	publishedAt: string;
	updatedAt: string | null;
	canonical: string | null;
	image: string;
	series?: { name: string; href: string; part: number } | null;
}): Json {
	const url = canonicalFor(post.slug, post.canonical);
	const archived = post.era === 'archivo';
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BlogPosting',
				headline: post.title,
				description: post.description || undefined,
				inLanguage: post.lang,
				datePublished: post.publishedAt,
				dateModified: modifiedAt(post),
				image: [post.image],
				url,
				mainEntityOfPage: url,
				keywords: post.tags.length ? post.tags.join(', ') : undefined,
				author: person,
				publisher: { '@id': PERSON_ID },
				...(post.series && {
					position: post.series.part,
					isPartOf: { '@type': 'CreativeWorkSeries', name: post.series.name, url: `${SITE_URL}${post.series.href}` }
				})
			},
			breadcrumbs([
				{ name: 'Blog', path: '/blog' },
				...(archived ? [{ name: post.lang === 'en' ? 'Archive' : 'Archivo', path: '/blog/archivo' }] : []),
				...(post.series ? [{ name: post.series.name, path: post.series.href }] : []),
				{ name: post.title, path: `/blog/${post.slug}` }
			])
		]
	};
}

/** Last change, never earlier than the publication date (scheduled posts are edited before they go out). */
export const modifiedAt = (post: { publishedAt: string; updatedAt: string | null }) =>
	post.updatedAt && new Date(post.updatedAt) > new Date(post.publishedAt) ? post.updatedAt : post.publishedAt;

export const seriesJsonLd = (name: string, href: string, parts: { slug: string; title: string }[]): Json => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'ItemList',
			name,
			url: `${SITE_URL}${href}`,
			itemListElement: parts.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: p.title,
				url: `${SITE_URL}/blog/${p.slug}`
			}))
		},
		breadcrumbs([
			{ name: 'Blog', path: '/blog' },
			{ name, path: href }
		])
	]
});
