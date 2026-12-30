import { compile } from 'mdsvex';
import GithubSlugger from 'github-slugger';
import { PODCAST_URL } from '#lib/site.ts';

export interface TocItem {
	depth: number;
	text: string;
	id: string;
}

export interface RenderedArticle {
	html: string;
	toc: TocItem[];
}

/** Text of a heading as a reader sees it: no tags, entities decoded. */
const plainText = (html: string) =>
	html
		.replace(/<[^>]+>/g, '')
		.replace(/&#(\d+);/g, (_m, code) => String.fromCodePoint(Number(code)))
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, '&')
		.trim();

const sameText = (a: string, b: string) => {
	const norm = (t: string) => t.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
	return norm(a) === norm(b);
};

/** `title` is the page's own h1: a first heading that repeats it is dropped, so the page has only one. */
export async function renderMarkdown(content: string, title?: string): Promise<RenderedArticle> {
	if (!content) {
		return { html: '', toc: [] };
	}

	const slugger = new GithubSlugger();
	const toc: TocItem[] = [];

	// 1. Process custom components/embeds
	let processed = content
		.replace(
			/<YouTube\s+(?:id|videoId)=["']([^"']+)["'][^>]*\/>/g,
			(_m, id) => `
		<div class="my-8 aspect-video w-full rounded-2xl overflow-hidden shadow-xl border border-zinc-200 dark:border-zinc-800 bg-black">
			<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" class="w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
		</div>
	`
		)
		.replace(
			/<Podcast\s+episode=["']([^"']+)["'][^>]*\/>/g,
			(_m, ep) => `
		<div class="my-6 rounded-xl overflow-hidden shadow border border-zinc-200 dark:border-zinc-800">
			<iframe src="https://podcasters.spotify.com/pod/show/cafecontech/embed/episodes/${ep}" height="102px" width="100%" frameborder="0" scrolling="no"></iframe>
		</div>
	`
		)
		.replace(
			/<Buzzsprout\s+id=["']([^"']+)["'][^>]*\/>/g,
			(_m, id) => `
		<div class="my-6 rounded-xl overflow-hidden shadow border border-zinc-200 dark:border-zinc-800">
			<iframe src="https://www.buzzsprout.com/${id}?client_source=small_player&iframe=true" loading="lazy" width="100%" height="200" frameborder="0" scrolling="no"></iframe>
		</div>
	`
		)
		.replace(
			/<TLDR>([\s\S]*?)<\/TLDR>/g,
			(_m, inner) => `<div class="note"><p class="note-title">En resumen</p>${inner.trim()}</div>`
		)
		.replace(
			/<Disclaimer>([\s\S]*?)<\/Disclaimer>/g,
			(_m, inner) => `<div class="note"><p class="note-title">Nota</p>${inner.trim()}</div>`
		)
		.replace(
			/<Warning>([\s\S]*?)<\/Warning>/g,
			(_m, inner) => `<div class="note note-warning"><p class="note-title">Cuidado</p>${inner.trim()}</div>`
		);

	// 2. Compile via mdsvex
	const compiled = await compile(processed);
	let html = compiled ? compiled.code : '';

	// 3. Clean svelte html interpolation artifacts: {@html `...`}
	html = html.replace(/\{@html `([\s\S]*?)`\}/g, '$1');

	// 4. Heading ids and TOC, read from the HTML so "# comments" inside code never count as headings.
	// The page title is the only h1: a repeated title goes away and other h1s become h2.
	if (title) {
		html = html.replace(/^\s*<h1>([\s\S]*?)<\/h1>/, (m, text) => (sameText(plainText(text), title) ? '' : m));
	}
	html = html.replace(/<h([1-3])>([\s\S]*?)<\/h\1>/g, (_match, level, text) => {
		const depth = Math.max(2, Number(level));
		const plain = plainText(text);
		const id = slugger.slug(plain);
		toc.push({ depth, text: plain, id });
		return `<h${depth} id="${id}">${text}</h${depth}>`;
	});

	// 5. Old posts link the podcast at cafecon.tech, which is no longer ours.
	// Only link targets change; images or embeds that used the domain are left alone.
	html = html.replace(
		/href=(["'])(?:https?:)?(?:\/\/)?(?:www\.)?cafecon\.tech(?:[/?#][^"']*)?\1/gi,
		(_m, q) => `href=${q}${PODCAST_URL}${q}`
	);

	// 6. Links between old posts used /blog/post/<slug>, which now redirects.
	html = html.replace(/href=(["'])(?:https?:\/\/(?:www\.)?matiashernandez\.dev)?\/blog\/post\//gi, 'href=$1/blog/');

	return { html, toc };
}
