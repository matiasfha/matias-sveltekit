<script lang="ts">
	// Filterable post grid shared by /blog (current posts, filtered by theme) and
	// /blog/archivo (historic posts, filtered by language and tag).
	import type { Snippet } from 'svelte';
	import { Search, X } from 'lucide-svelte';
	import ArticleCard from '$components/ArticleCard.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import { page } from '$app/state';
	import { THEMES, themeTitle } from '#lib/site.ts';

	type ListArticle = {
		slug: string;
		title: string;
		description: string;
		banner: string | null;
		tags: string[];
		lang: string;
		theme: string | null;
		publishedAt: string;
		readingTime: string | null;
		featured: boolean | null;
		youtubeUrl: string | null;
	};

	let {
		data,
		mode,
		title,
		intro,
		header,
		empty
	}: {
		data: { articles: ListArticle[]; popularTags: { name: string; count: number }[] };
		/** current: featured post + theme filters. archive: language tabs + tag filters. */
		mode: 'current' | 'archive';
		title: string;
		intro: string;
		/** Shown under the intro, e.g. a link to the archive. */
		header?: Snippet;
		/** Shown instead of the filters and grid when the list has no posts at all. */
		empty?: Snippet;
	} = $props();

	const TAGS_SHOWN = 8;

	let searchQuery = $state('');
	let selectedLang = $state<'all' | 'es' | 'en'>('all');
	let selectedTag = $state<string | null>(null);
	// /blog?tema=ai-native opens with that theme selected.
	let selectedTheme = $state<string | null>(
		THEMES.some((t) => t.slug === page.url.searchParams.get('tema'))
			? page.url.searchParams.get('tema')
			: null
	);
	let showAllTags = $state(false);

	const esCount = $derived(data.articles.filter((a) => a.lang === 'es').length);
	const enCount = $derived(data.articles.filter((a) => a.lang === 'en').length);

	// Themes that have at least one post, with counts.
	const themeFilters = $derived(
		THEMES.map((t) => ({ ...t, count: data.articles.filter((a) => a.theme === t.slug).length })).filter(
			(t) => t.count > 0
		)
	);

	const visibleTags = $derived(showAllTags ? data.popularTags : data.popularTags.slice(0, TAGS_SHOWN));

	const filtering = $derived(
		!!searchQuery.trim() || selectedLang !== 'all' || !!selectedTag || !!selectedTheme
	);

	// Current posts: the featured one (or the newest) goes on top while nothing is filtered.
	const featured = $derived(
		mode === 'current' && !filtering && data.articles.length > 1
			? (data.articles.find((a) => a.featured) ?? data.articles[0])
			: null
	);

	const filteredArticles = $derived.by(() => {
		const query = searchQuery.toLowerCase().trim();
		return data.articles.filter((article) => {
			if (article === featured) return false;
			if (selectedLang !== 'all' && article.lang !== selectedLang) return false;
			if (selectedTag && !article.tags.includes(selectedTag)) return false;
			if (selectedTheme && article.theme !== selectedTheme) return false;
			if (query) {
				const hit =
					article.title.toLowerCase().includes(query) ||
					article.description.toLowerCase().includes(query) ||
					article.tags.some((t) => t.toLowerCase().includes(query));
				if (!hit) return false;
			}
			return true;
		});
	});

	// The archive reads as a list by year, newest first.
	const years = $derived.by(() => {
		const map = new Map<string, ListArticle[]>();
		for (const a of filteredArticles) {
			const year = a.publishedAt.slice(0, 4);
			map.set(year, [...(map.get(year) ?? []), a]);
		}
		return [...map];
	});

	const shownCount = $derived(filteredArticles.length + (featured ? 1 : 0));

	function resetFilters() {
		searchQuery = '';
		selectedLang = 'all';
		selectedTag = null;
		selectedTheme = null;
	}

	const pill = (active: boolean) =>
		`px-3 py-1.5 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
			active
				? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-semibold'
				: 'bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800'
		}`;

	const tab = (active: boolean) =>
		`px-4 py-2 rounded-xl transition ${
			active
				? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
				: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
		}`;

	const badgeFor = (a: ListArticle) =>
		mode === 'current' ? (themeTitle(a.theme) ?? a.tags[0] ?? null) : (a.tags[0] ?? null);
</script>

{#snippet card(article: ListArticle)}
	<ArticleCard
		href="/blog/{article.slug}"
		title={article.title}
		summary={article.description}
		date={article.publishedAt}
		readingTime={article.readingTime}
		badge={badgeFor(article)}
		hasVideo={!!article.youtubeUrl}
		banner={article.banner}
		lang={article.lang}
	/>
{/snippet}

<div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
	<header class="space-y-4 max-w-3xl">
		<h1 class="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
			{title}
		</h1>
		<p class="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
			{intro}
		</p>
		{@render header?.()}
	</header>

	{#if data.articles.length === 0 && empty}
		{@render empty()}
	{:else}
		{#if featured}
			<section aria-label="Artículo destacado" class="max-w-3xl">
				{@render card(featured)}
			</section>
		{/if}

		<section class="space-y-6" aria-label="Filtros">
			<div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
				{#if mode === 'archive' && esCount > 0 && enCount > 0}
					<div
						class="inline-flex p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 self-start text-xs font-bold"
					>
						<button type="button" onclick={() => (selectedLang = 'all')} aria-pressed={selectedLang === 'all'} class={tab(selectedLang === 'all')}>
							Todos ({data.articles.length})
						</button>
						<button type="button" onclick={() => (selectedLang = 'es')} aria-pressed={selectedLang === 'es'} class={tab(selectedLang === 'es')}>
							Español <span class="opacity-70">({esCount})</span>
						</button>
						<button type="button" onclick={() => (selectedLang = 'en')} aria-pressed={selectedLang === 'en'} class={tab(selectedLang === 'en')}>
							English <span class="opacity-70">({enCount})</span>
						</button>
					</div>
				{/if}

				{#if mode === 'current' && themeFilters.length > 0}
					<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Temas">
						<button type="button" onclick={() => (selectedTheme = null)} aria-pressed={!selectedTheme} class={pill(!selectedTheme)}>
							Todos
						</button>
						{#each themeFilters as t (t.slug)}
							<button
								type="button"
								onclick={() => (selectedTheme = selectedTheme === t.slug ? null : t.slug)}
								aria-pressed={selectedTheme === t.slug}
								class={pill(selectedTheme === t.slug)}
							>
								{t.title} <span class="text-[10px] opacity-60">({t.count})</span>
							</button>
						{/each}
					</div>
				{/if}

				<div class="relative flex-1 max-w-md md:ml-auto">
					<Search class="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
					<label for="blog-search" class="sr-only">Buscar artículos</label>
					<input
						id="blog-search"
						type="search"
						bind:value={searchQuery}
						placeholder="Busca por título o tema…"
						class="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition shadow-inner"
					/>
					{#if searchQuery}
						<button
							type="button"
							onclick={() => (searchQuery = '')}
							class="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 transition"
							aria-label="Borrar búsqueda"
						>
							<X class="w-3.5 h-3.5" />
						</button>
					{/if}
				</div>
			</div>

			{#if mode === 'archive' && data.popularTags.length > 0}
				<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Etiquetas">
					{#each visibleTags as tag (tag.name)}
						<button
							type="button"
							onclick={() => (selectedTag = selectedTag === tag.name ? null : tag.name)}
							aria-pressed={selectedTag === tag.name}
							class={pill(selectedTag === tag.name)}
						>
							#{tag.name} <span class="text-[10px] opacity-60">({tag.count})</span>
						</button>
					{/each}
					{#if data.popularTags.length > TAGS_SHOWN}
						<button type="button" onclick={() => (showAllTags = !showAllTags)} class="link-quiet text-xs ml-1">
							{showAllTags ? 'Ver menos' : 'Ver todos'}
						</button>
					{/if}
				</div>
			{/if}
		</section>

		<div class="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60">
			<span>{shownCount} {shownCount === 1 ? 'artículo' : 'artículos'}</span>
			{#if filtering}
				<button type="button" onclick={resetFilters} class="link-quiet text-xs">Quitar filtros</button>
			{/if}
		</div>

		{#if filteredArticles.length > 0 && mode === 'archive'}
			{#each years as [year, list] (year)}
				<section class="grid gap-x-10 gap-y-2 md:grid-cols-[6rem_1fr]" aria-labelledby="y{year}">
					<h2 id="y{year}" class="pt-4 text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white">{year}</h2>
					<ul class="min-w-0">
						{#each list as a (a.slug)}
							<li class="border-t border-zinc-200 py-4 dark:border-zinc-800">
								<a href="/blog/{a.slug}" lang={a.lang} class="break-words font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-white">{a.title}</a>
								{#if a.lang === 'en'}<span class="badge ml-2">EN</span>{/if}
								<p lang={a.lang} class="clamp-1 mt-1 text-sm text-zinc-600 dark:text-zinc-400">{a.description}</p>
							</li>
						{/each}
					</ul>
				</section>
			{/each}
		{:else if filteredArticles.length > 0}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each filteredArticles as article (article.slug)}
					{@render card(article)}
				{/each}
			</div>
		{:else if !featured}
			<div
				class="py-16 text-center rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/40 border border-dashed border-zinc-300 dark:border-zinc-800 space-y-4"
			>
				<div class="space-y-1">
					<h2 class="text-base font-bold text-zinc-900 dark:text-white">No hay artículos</h2>
					<p class="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto">
						Ningún artículo coincide con tu búsqueda y filtros. Prueba con otra palabra u otro tema.
					</p>
				</div>
				<button type="button" onclick={resetFilters} class="btn-secondary text-sm">Quitar filtros</button>
			</div>
		{/if}
	{/if}

	{#if page.data.newsletterEnabled}
		<NewsletterBox tag="blog" />
	{/if}
</div>
