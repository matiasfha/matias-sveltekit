// Pure helpers for the article page (no database), covered by article.test.ts.

/**
 * Splits rendered HTML in the first half of the post, for the signup: before its second section when
 * possible, or else before another heading or between two blocks.
 * Returns the whole post in `before` when there is no safe place to cut.
 */
export function splitForSignup(html: string): { before: string; after: string } {
	const at = (re: RegExp) => [...html.matchAll(re)].map((m) => m.index);
	const [first, second] = at(/<h2[ >]/g);
	// Best place first: a section, then a subsection, then a paragraph that starts after a finished block.
	const nearQuarter = (cuts: number[]) =>
		cuts.sort((a, b) => Math.abs(a / html.length - 0.25) - Math.abs(b / html.length - 0.25));
	const places = [
		second,
		first,
		...nearQuarter(at(/<h[34][ >]/g)),
		// Not after ":", which announces what comes next.
		...nearQuarter(at(/(?<=(?<!:\s*(?:<\/\w+>)*)<\/(?:p|pre|ul|ol|blockquote|div)>\s*)<p[ >]/g))
	];
	for (const place of places) {
		if (place === undefined) continue;
		const share = place / html.length;
		// Too early interrupts the opening; too late is the form at the end again.
		if (share < 0.05 || share > 0.5) continue;
		if (isTopLevel(html.slice(0, place))) return { before: html.slice(0, place), after: html.slice(place) };
	}
	return { before: html, after: '' };
}

/** False when a container is still open: cutting there would break the markup. */
function isTopLevel(html: string) {
	return ['div', 'section', 'aside', 'blockquote', 'ul', 'ol', 'table', 'details'].every((tag) => {
		const open = html.match(new RegExp(`<${tag}[ >]`, 'g'))?.length ?? 0;
		const close = html.match(new RegExp(`</${tag}>`, 'g'))?.length ?? 0;
		return open === close;
	});
}

export type RelatedCandidate = {
	slug: string;
	tags: string[];
	theme: string | null;
	series: string | null;
	era: string;
	publishedAt: string;
};

const norm = (t: string) => t.trim().toLowerCase();

/**
 * Same series, then theme, then shared tags. Current posts get a bonus so the archive leads to new work.
 * Posts with nothing in common are left out: a short list beats an unrelated one.
 */
export function rankRelated<T extends RelatedCandidate>(
	post: Pick<RelatedCandidate, 'tags' | 'theme' | 'series'>,
	candidates: T[],
	limit = 3
): T[] {
	const own = new Set(post.tags.map(norm));
	const score = (c: T) =>
		(post.series && c.series === post.series ? 4 : 0) +
		(post.theme && c.theme === post.theme ? 3 : 0) +
		(c.era === 'actual' ? 3 : 0) +
		2 * Math.min(3, new Set(c.tags.map(norm).filter((t) => own.has(t))).size);
	return candidates
		.map((c) => ({ c, s: score(c) }))
		.filter(({ s }) => s > 0)
		.sort((a, b) => b.s - a.s || b.c.publishedAt.localeCompare(a.c.publishedAt))
		.slice(0, limit)
		.map(({ c }) => c);
}

/** The opening paragraphs of a post, for the home reader. Stops at the first heading, code block or embed. */
export function openingOf(html: string, maxChars = 650): string {
	const out: string[] = [];
	let length = 0;
	for (const [block, tag] of html.matchAll(/<(p|blockquote|h[1-6]|pre|div|ul|ol|table)\b[^>]*>[\s\S]*?<\/\1>/g)) {
		const text = block.replace(/<[^>]+>/g, '').trim();
		if (tag !== 'p' && tag !== 'blockquote') {
			if (length > 0) break;
			continue;
		}
		if (!text) continue;
		if (length > 0 && length + text.length > maxChars) break;
		// A preview: images and links stay on the post's page.
		out.push(block.replace(/<img[^>]*>|<\/?a\b[^>]*>/g, ''));
		length += text.length;
	}
	return out.join('\n');
}

/** "/" can't travel inside a path segment: async/await lives at /topic/async-await. */
export const topicSlug = (tag: string) => tag.trim().toLowerCase().replace(/\//g, '-');
export const topicHref = (tag: string) => `/topic/${encodeURIComponent(topicSlug(tag))}`;
