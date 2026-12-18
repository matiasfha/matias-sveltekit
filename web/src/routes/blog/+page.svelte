<script lang="ts">
	import type { PageData } from './$types.js';
	import {
		Search,
		X,
		BookOpen,
		Calendar,
		Clock,
		ArrowRight,
		Sparkles,
		Tag as TagIcon
	} from 'lucide-svelte';

	let { data } = $props<{ data: PageData }>();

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

	function formatDate(iso: string) {
		try {
			return new Date(iso).toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'short',
				day: 'numeric'
			});
		} catch {
			return iso;
		}
	}

	function resetFilters() {
		searchQuery = '';
		selectedLang = 'all';
		selectedTag = null;
	}
</script>

<svelte:head>
	<title>Blog & Tutorials | Matías Hernández</title>
	<meta
		name="description"
		content="Explore guides, tutorials, and deep dives on TypeScript, web architecture, React, Svelte, and developer career."
	/>
</svelte:head>

<div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
	<!-- Page Header -->
	<header class="space-y-4 max-w-3xl">
		<div
			class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20"
		>
			<BookOpen class="w-3.5 h-3.5" />
			<span>Technical Writing & Guides</span>
		</div>
		<h1 class="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
			Articles & Tutorials
		</h1>
		<p class="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
			Deep dives, architectural insights, and practical guides on TypeScript, modern frontend frameworks, and distributed software engineering.
		</p>
	</header>

	<!-- Filters & Search Controls -->
	<section class="space-y-6">
		<div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
			<!-- Language Tabs -->
			<div
				class="inline-flex p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 self-start text-xs font-bold"
			>
				<button
					type="button"
					onclick={() => (selectedLang = 'all')}
					class={`px-4 py-2 rounded-xl transition ${
						selectedLang === 'all'
							? 'bg-white dark:bg-zinc-800 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					All ({data.articles.length})
				</button>
				<button
					type="button"
					onclick={() => (selectedLang = 'es')}
					class={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
						selectedLang === 'es'
							? 'bg-white dark:bg-zinc-800 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					<span>🇪🇸 Español</span>
					<span class="opacity-70">({esCount})</span>
				</button>
				<button
					type="button"
					onclick={() => (selectedLang = 'en')}
					class={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
						selectedLang === 'en'
							? 'bg-white dark:bg-zinc-800 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					<span>🇬🇧 English</span>
					<span class="opacity-70">({enCount})</span>
				</button>
			</div>

			<!-- Search Box -->
			<div class="relative flex-1 max-w-md">
				<Search
					class="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
				/>
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="Search articles by title, topic..."
					class="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition shadow-inner"
				/>
				{#if searchQuery}
					<button
						onclick={() => (searchQuery = '')}
						class="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 transition"
						aria-label="Clear search"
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
					<span>Topics:</span>
				</div>
				{#each data.popularTags as tag}
					<button
						type="button"
						onclick={() => (selectedTag = selectedTag === tag.name ? null : tag.name)}
						class={`px-3 py-1 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
							selectedTag === tag.name
								? 'bg-cyan-400 text-zinc-950 font-bold shadow-sm'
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
						class="text-xs text-cyan-600 dark:text-cyan-400 hover:underline font-semibold ml-2"
					>
						Clear topic
					</button>
				{/if}
			</div>
		{/if}
	</section>

	<!-- Results Count / Active Filter Header -->
	<div class="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60">
		<span>Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}</span>
		{#if searchQuery || selectedLang !== 'all' || selectedTag}
			<button
				type="button"
				onclick={resetFilters}
				class="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold"
			>
				Reset all filters
			</button>
		{/if}
	</div>

	<!-- Articles Grid -->
	{#if filteredArticles.length > 0}
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each filteredArticles as article}
				<article
					class="group relative rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden hover:border-cyan-500/40 dark:hover:border-cyan-500/40 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-cyan-500/5 flex flex-col justify-between"
				>
					<div class="flex flex-col">
						<!-- Cover Image -->
						{#if article.banner}
							<a
								href={`/blog/${article.slug}`}
								class="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 block"
							>
								<img
									src={article.banner}
									alt={article.title}
									loading="lazy"
									class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
								/>
							</a>
						{:else}
							<div
								class="aspect-video w-full bg-gradient-to-br from-cyan-500/10 via-zinc-100 dark:via-zinc-900 to-sky-500/10 flex items-center justify-center text-zinc-400"
							>
								<BookOpen class="w-8 h-8 opacity-40" />
							</div>
						{/if}

						<div class="p-6 space-y-3">
							<!-- Badges -->
							<div class="flex items-center gap-2">
								<span
									class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20"
								>
									{article.lang.toUpperCase()}
								</span>
								{#if article.tags[0]}
									<span
										class="text-xs font-medium px-2 py-0.5 rounded-full bg-zinc-200/60 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
									>
										#{article.tags[0]}
									</span>
								{/if}
							</div>

							<!-- Title -->
							<h3
								class="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-snug"
							>
								<a href={`/blog/${article.slug}`}>
									{article.title}
								</a>
							</h3>

							<!-- Description -->
							{#if article.description}
								<p class="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
									{article.description}
								</p>
							{/if}
						</div>
					</div>

					<!-- Metadata Footer -->
					<div
						class="px-6 py-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100/30 dark:bg-zinc-900/30"
					>
						<div class="flex items-center gap-1.5">
							<Calendar class="w-3.5 h-3.5" />
							<span>{formatDate(article.publishedAt)}</span>
						</div>
						{#if article.readingTime}
							<div class="flex items-center gap-1.5">
								<Clock class="w-3.5 h-3.5" />
								<span>{article.readingTime}</span>
							</div>
						{/if}
					</div>
				</article>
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
				<h3 class="text-base font-bold text-zinc-900 dark:text-white">No articles found</h3>
				<p class="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
					No articles match your current search and filter settings. Try clearing the query or selecting another topic.
				</p>
			</div>
			<button
				type="button"
				onclick={resetFilters}
				class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-cyan-400 text-zinc-950 hover:bg-cyan-300 transition"
			>
				Reset Filters
			</button>
		</div>
	{/if}
</div>
