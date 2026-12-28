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

export async function renderMarkdown(content: string): Promise<RenderedArticle> {
	if (!content) {
		return { html: '', toc: [] };
	}

	const slugger = new GithubSlugger();
	const headingRegex = /^(#{1,3})\s+(.+)$/gm;
	const toc: TocItem[] = [];
	let m: RegExpExecArray | null;

	while ((m = headingRegex.exec(content)) !== null) {
		const depth = m[1].length;
		const text = m[2].trim().replace(/<[^>]+>/g, '');
		const id = slugger.slug(text);
		toc.push({ depth, text, id });
	}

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
			(_m, inner) => `
		<div class="my-6 p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-zinc-800 dark:text-zinc-200">
			<div class="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-2">
				<span>📌</span> TL;DR
			</div>
			<div class="text-sm leading-relaxed">${inner.trim()}</div>
		</div>
	`
		)
		.replace(
			/<Disclaimer>([\s\S]*?)<\/Disclaimer>/g,
			(_m, inner) => `
		<div class="my-6 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-zinc-800 dark:text-zinc-200">
			<div class="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
				<span>⚠️</span> Nota
			</div>
			<div class="text-sm leading-relaxed">${inner.trim()}</div>
		</div>
	`
		)
		.replace(
			/<Warning>([\s\S]*?)<\/Warning>/g,
			(_m, inner) => `
		<div class="my-6 p-5 rounded-2xl bg-red-500/10 border border-red-500/30 text-zinc-800 dark:text-zinc-200">
			<div class="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-red-600 dark:text-red-400 mb-2">
				<span>⚠️</span> Alerta
			</div>
			<div class="text-sm leading-relaxed">${inner.trim()}</div>
		</div>
	`
		);

	// 2. Compile via mdsvex
	const compiled = await compile(processed);
	let html = compiled ? compiled.code : '';

	// 3. Clean svelte html interpolation artifacts: {@html `...`}
	html = html.replace(/\{@html `([\s\S]*?)`\}/g, '$1');

	// 4. Inject slug IDs into headings for TOC linking
	slugger.reset();
	html = html.replace(/<h([1-3])>([\s\S]*?)<\/h\1>/g, (_match, level, text) => {
		const plain = text.replace(/<[^>]+>/g, '').trim();
		const id = slugger.slug(plain);
		return `<h${level} id="${id}" class="scroll-mt-24 group flex items-center gap-2">${text}<a href="#${id}" class="opacity-0 group-hover:opacity-100 text-cyan-500 transition-opacity font-normal no-underline text-base">#</a></h${level}>`;
	});

	// 5. Old posts link the podcast at cafecon.tech, which is no longer ours.
	// Only link targets change; images or embeds that used the domain are left alone.
	html = html.replace(
		/href=(["'])(?:https?:)?(?:\/\/)?(?:www\.)?cafecon\.tech(?:[/?#][^"']*)?\1/gi,
		(_m, q) => `href=${q}${PODCAST_URL}${q}`
	);

	return { html, toc };
}
