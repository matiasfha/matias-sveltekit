<script lang="ts">
	// Filterable post grid shared by /blog (current posts) and /blog/archivo (historic posts).
	import type { Snippet } from 'svelte';
	import { Search, X, Tag as TagIcon } from 'lucide-svelte';
	import ArticleCard from '$components/ArticleCard.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import { page } from '$app/state';

	type ListArticle = {
		slug: string;
		title: string;
		description: string;
		banner: string | null;
		tags: string[];
		lang: string;
		publishedAt: string;
		youtubeUrl: string | null;
	};

	let {
		data,
		title,
		intro,
		header,
		empty
	}: {
		data: { articles: ListArticle[]; popularTags: { name: string; count: number }[] };
		title: string;
		intro: string;
		/** Shown under the intro, e.g. a link to the archive. */
		header?: Snippet;
		/** Shown instead of the filters and grid when the list has no posts at all. */
		empty?: Snippet;
	} = $props();

	let searchQuery = $state('');
	let selectedLang = $state<'all' | 'es' | 'en'>('all');
	let selectedTag = $state<string | null>(null);

	// Count by language
	let esCount = $derived(data.articles.filter((a) => a.lang === 'es').length);
	let enCount = $derived(data.articles.filter((a) => a.lang === 'en').length);

	// Reactive filtering
	let filteredArticles = $derived.by(() => {
		return data.articles.filter((article) => {
			// Language filter
			if (selectedLang !== 'all' && article.lang !== selectedLang) {
				return false;
			}

			// Tag filter
			if (selectedTag && !article.tags.includes(selectedTag)) {
				return false;
			}

			// Search query
			if (searchQuery.trim()) {
				const query = searchQuery.toLowerCase().trim();
				const matchTitle = article.title.toLowerCase().includes(query);
				const matchDesc = article.description.toLowerCase().includes(query);
				const matchTags = article.tags.some((t) => t.toLowerCase().includes(query));
				if (!matchTitle && !matchDesc && !matchTags) {
					return false;
				}
			}

			return true;
		});
	});

	function resetFilters() {
		searchQuery = '';
		selectedLang = 'all';
		selectedTag = null;
	}
</script>


<div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
	<!-- Page Header -->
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

	<!-- Filters & Search Controls -->
	<section class="space-y-6">
		<div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
			<!-- Language tabs, only when both languages are present -->
			{#if esCount > 0 && enCount > 0}
				<div
					class="inline-flex p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 self-start text-xs font-bold"
				>
					<button
						type="button"
						onclick={() => (selectedLang = 'all')}
						aria-pressed={selectedLang === 'all'}
						class={`px-4 py-2 rounded-xl transition ${
							selectedLang === 'all'
								? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
								: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
						}`}
					>
						Todos ({data.articles.length})
					</button>
					<button
						type="button"
						onclick={() => (selectedLang = 'es')}
						aria-pressed={selectedLang === 'es'}
						class={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
							selectedLang === 'es'
								? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
								: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
						}`}
					>
						<span>🇪🇸 Español</span>
						<span class="opacity-70">({esCount})</span>
					</button>
					<button
						type="button"
						onclick={() => (selectedLang = 'en')}
						aria-pressed={selectedLang === 'en'}
						class={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
							selectedLang === 'en'
								? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
								: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
						}`}
					>
						<span>🇬🇧 English</span>
						<span class="opacity-70">({enCount})</span>
					</button>
				</div>
			{/if}

			<!-- Search Box -->
			<div class="relative flex-1 max-w-md">
				<Search
					class="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
				/>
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
						onclick={() => (searchQuery = '')}
						class="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 transition"
						aria-label="Borrar búsqueda"
					>
						<X class="w-3.5 h-3.5" />
					</button>
				{/if}
			</div>
		</div>

		<!-- Tag Pills -->
		{#if data.popularTags.length > 0}
			<div class="flex flex-wrap items-center gap-2 pt-2">
				<div class="flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mr-1">
					<TagIcon class="w-3.5 h-3.5" />
					<span>Temas:</span>
				</div>
				{#each data.popularTags as tag}
					<button
						type="button"
						onclick={() => (selectedTag = selectedTag === tag.name ? null : tag.name)}
						aria-pressed={selectedTag === tag.name}
						class={`px-3 py-1 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
							selectedTag === tag.name
								? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-semibold'
								: 'bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800'
						}`}
					>
						<span>#{tag.name}</span>
						<span class="text-[10px] opacity-60">({tag.count})</span>
					</button>
				{/each}

				{#if selectedTag}
					<button
						type="button"
						onclick={() => (selectedTag = null)}
						class="link-quiet text-xs ml-2"
					>
						Quitar tema
					</button>
				{/if}
			</div>
		{/if}
	</section>

	<!-- Results Count / Active Filter Header -->
	<div class="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60">
		<span>{filteredArticles.length} {filteredArticles.length === 1 ? 'artículo' : 'artículos'}</span>
		{#if searchQuery || selectedLang !== 'all' || selectedTag}
			<button
				type="button"
				onclick={resetFilters}
				class="link-quiet text-xs"
			>
				Quitar filtros
			</button>
		{/if}
	</div>

	<!-- Articles Grid -->
	{#if filteredArticles.length > 0}
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each filteredArticles as article (article.slug)}
				<ArticleCard
					href="/blog/{article.slug}"
					title={article.title}
					summary={article.description}
					date={article.publishedAt}
					badge={article.tags[0] ?? null}
					hasVideo={!!article.youtubeUrl}
					banner={article.banner}
					lang={article.lang}
				/>
			{/each}
		</div>
	{:else}
		<!-- Empty State -->
		<div
			class="py-16 text-center rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/40 border border-dashed border-zinc-300 dark:border-zinc-800 space-y-4"
		>
			<div
				class="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mx-auto text-zinc-400"
			>
				<Search class="w-6 h-6" />
			</div>
			<div class="space-y-1">
				<h3 class="text-base font-bold text-zinc-900 dark:text-white">No hay artículos</h3>
				<p class="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
					Ningún artículo coincide con tu búsqueda y filtros. Prueba con otra palabra u otro tema.
				</p>
			</div>
			<button
				type="button"
				onclick={resetFilters}
				class="btn-secondary text-sm"
			>
				Quitar filtros
			</button>
		</div>
	{/if}

	{/if}

	{#if page.data.newsletterEnabled}
		<NewsletterBox />
	{/if}
</div>
