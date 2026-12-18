<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import ArticleCard from './ArticleCard.svelte';

	interface Article {
		slug: string;
		title: string;
		description: string;
		banner: string | null;
		tags: string[];
		lang: string;
		publishedAt: string;
		youtubeUrl?: string | null;
	}

	let { articles = [] }: { articles: Article[] } = $props();
</script>

<section class="section">
	<div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
		<div class="space-y-3">
			<h2 class="section-title">Últimos artículos</h2>
			<p class="max-w-lg text-base text-zinc-600 dark:text-zinc-400">
				Guías prácticas sobre desarrollo web, TypeScript, arquitectura y cómo trabajar con agentes.
			</p>
		</div>
		<a href="/blog" class="link-quiet">
			Ver todos los artículos
			<ArrowRight class="h-4 w-4" aria-hidden="true" />
		</a>
	</div>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
		{#each articles as article (article.slug)}
			<ArticleCard
				href="/blog/{article.slug}"
				title={article.title}
				summary={article.description}
				date={article.publishedAt}
				badge={article.tags?.[0] ?? null}
				hasVideo={!!article.youtubeUrl}
				banner={article.banner}
				lang={article.lang}
			/>
		{/each}
	</div>
</section>
