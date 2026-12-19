<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import ArticleCard from './ArticleCard.svelte';
	import NewsletterBox from './NewsletterBox.svelte';
	import { page } from '$app/state';
	import { themeTitle } from '$lib/site';

	interface Article {
		slug: string;
		title: string;
		description: string;
		banner: string | null;
		tags: string[];
		lang: string;
		theme?: string | null;
		readingTime?: string | null;
		publishedAt: string;
		youtubeUrl?: string | null;
	}

	let {
		articles = [],
		archivedCount = 0,
		nextPublication = null
	}: { articles: Article[]; archivedCount?: number; nextPublication?: string | null } = $props();

	const nextDate = $derived(
		nextPublication
			? new Date(nextPublication).toLocaleDateString('es-CL', { day: 'numeric', month: 'long' })
			: null
	);
</script>

<section class="section">
	<div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
		<div class="space-y-3">
			<h2 class="section-title">Últimos artículos</h2>
			<p class="max-w-lg text-base text-zinc-600 dark:text-zinc-400">
				Guías prácticas sobre desarrollo web, TypeScript, arquitectura y cómo trabajar con agentes.
			</p>
		</div>
		{#if articles.length > 0}
			<a href="/blog" class="link-quiet">
				Ver todos los artículos
				<ArrowRight class="h-4 w-4" aria-hidden="true" />
			</a>
		{/if}
	</div>

	{#if articles.length === 0}
		<div class="space-y-6">
			<p class="text-zinc-700 dark:text-zinc-300">
				{#if nextDate}
					El próximo artículo sale el {nextDate}.
				{:else}
					El primer artículo de esta etapa viene pronto.
				{/if}
			</p>
			{#if page.data.newsletterEnabled}
				<NewsletterBox />
			{/if}
		</div>
	{/if}

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
		{#each articles as article (article.slug)}
			<ArticleCard
				href="/blog/{article.slug}"
				title={article.title}
				summary={article.description}
				date={article.publishedAt}
				badge={themeTitle(article.theme) ?? article.tags?.[0] ?? null}
				readingTime={article.readingTime}
				hasVideo={!!article.youtubeUrl}
				banner={article.banner}
				lang={article.lang}
			/>
		{/each}
	</div>

	{#if archivedCount > 0}
		<a href="/blog/archivo" class="link-quiet mt-8 inline-flex">
			Ver el archivo ({archivedCount} artículos)
			<ArrowRight class="h-4 w-4" aria-hidden="true" />
		</a>
	{/if}
</section>
