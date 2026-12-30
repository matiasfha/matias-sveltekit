import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openingOf, rankRelated, splitForSignup, topicHref, topicSlug } from './article.ts';
import { articleJsonLd, canonicalFor, jsonLdScript, metaDescription, metaTitle, modifiedAt } from './seo.ts';

const p = (n: number) => `<p>${'x'.repeat(n)}</p>`;

test('the signup goes before the second section', () => {
	const html = `${p(200)}<h2 id="a">A</h2>${p(200)}<h2 id="b">B</h2>${p(2000)}`;
	const { before, after } = splitForSignup(html);
	assert.ok(after.startsWith('<h2 id="b">'));
	assert.equal(before + after, html);
});

test('falls back to the first section when the second one is too far', () => {
	const { after } = splitForSignup(`${p(300)}<h2>A</h2>${p(2000)}<h2>B</h2>${p(100)}`);
	assert.ok(after.startsWith('<h2>A'));
});

test('never cuts inside an open container, nor a post of one block', () => {
	const nested = `${p(200)}<blockquote><h2>A</h2></blockquote><div>${p(100)}<h2>B</h2>${p(900)}</div>`;
	assert.equal(splitForSignup(nested).after, '');
	assert.equal(splitForSignup(p(500)).after, '');
});

test('without a usable section it goes before a subsection, or else between paragraphs', () => {
	const sub = splitForSignup(`${p(500)}<h3 id="s">S</h3>${p(1500)}<h2>A</h2>${p(100)}`);
	assert.ok(sub.after.startsWith('<h3 id="s">'));
	const plain = splitForSignup(p(100).repeat(20));
	assert.ok(plain.before.length > 0 && plain.after.startsWith('<p>'));
	assert.equal(plain.before + plain.after, p(100).repeat(20));
});

test('a paragraph that ends in ":" stays with what it announces', () => {
	const html = `${p(200)}<p>Mira <strong>esto:</strong></p><p>uno</p>${p(700)}`;
	assert.ok(!splitForSignup(html).before.endsWith('esto:</strong></p>'));
});

const c = (slug: string, o = {}) => ({
	slug, tags: [], theme: null, series: null, era: 'archivo', publishedAt: '2021-01-01', ...o
});

test('related posts: current first, then shared tags, unrelated left out', () => {
	const got = rankRelated({ tags: ['TypeScript', 'tipos'], theme: null, series: null }, [
		c('unrelated', { publishedAt: '2023-01-01' }),
		c('one-tag', { tags: ['typescript'] }),
		c('two-tags', { tags: ['typescript ', 'Tipos'] }),
		c('current', { era: 'actual' })
	]);
	assert.deepEqual(got.map((r) => r.slug), ['two-tags', 'current', 'one-tag']);
});

test('the opening stops at the first heading or code block', () => {
	assert.equal(openingOf('<h1>T</h1><p><a href="/x">a</a></p><p><img src="x"></p><blockquote><p>b</p></blockquote><h2>S</h2><p>c</p>'), '<p>a</p>\n<blockquote><p>b</p></blockquote>');
	assert.equal(openingOf('<p>a</p><pre>code</pre><p>c</p>'), '<p>a</p>');
});

test('cross-posts keep their external canonical', () => {
	assert.equal(canonicalFor('a', 'https://egghead.io/blog/a'), 'https://egghead.io/blog/a');
	assert.equal(canonicalFor('a', 'https://matiashernandez.dev/blog/post/a'), 'https://matiashernandez.dev/blog/a');
	assert.equal(canonicalFor('a', 'nope'), 'https://matiashernandez.dev/blog/a');
	assert.equal(canonicalFor('a', 'https://notmatiashernandez.dev/a'), 'https://notmatiashernandez.dev/a');
});

test('JSON-LD cannot close its script tag and never goes back in time', () => {
	const title = 'a </script><b>';
	const html = jsonLdScript(
		articleJsonLd({ slug: 'a', title, description: '', lang: 'es', era: 'actual', tags: [], publishedAt: '2026-12-28T00:00:00Z', updatedAt: '2026-12-20T00:00:00Z', canonical: null, image: 'i' })
	);
	assert.equal(html.match(/<\/script>/g)?.length, 1);
	const graph = JSON.parse(html.replace(/^<script[^>]*>|<\/script>$/g, ''))['@graph'];
	assert.equal(graph[0].headline, title);
	assert.equal(graph[0].dateModified, '2026-12-28T00:00:00Z');
	assert.equal(modifiedAt({ publishedAt: '2026-01-01', updatedAt: '2026-02-01' }), '2026-02-01');
});

test('the site name only goes in titles that keep room for it', () => {
	assert.equal(metaTitle('Que son los Hooks'), 'Que son los Hooks | Matías Hernández');
	assert.equal(metaTitle('x'.repeat(50)), 'x'.repeat(50));
});

test('long descriptions end at a sentence or a word', () => {
	assert.equal(metaDescription('Corta.'), 'Corta.');
	assert.equal(metaDescription(`${'a'.repeat(80)}. ${'b'.repeat(120)}`), `${'a'.repeat(80)}.`);
	const cut = metaDescription('palabra '.repeat(40));
	assert.ok(cut.length <= 160 && cut.endsWith('palabra…'));
});

test('a tag with a slash gets a working topic link', () => {
	assert.equal(topicHref('Async/Await '), '/topic/async-await');
	assert.equal(topicSlug('async-await'), topicSlug('async/await'));
	assert.equal(topicHref('react hooks'), '/topic/react%20hooks');
});
