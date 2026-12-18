<script lang="ts">
	import { ArrowRight, Clock, Calendar } from 'lucide-svelte';

	interface Article {
		id: string;
		slug: string;
		title: string;
		description: string;
		banner: string | null;
		tags: string[];
		lang: string;
		publishedAt: string;
		readingTime: string | null;
	}

	let { articles = [] } = $props<{ articles: Article[] }>();

	function formatDate(iso: string) {
		try {
			return new Date(iso).toLocaleDateString('es-CL', {
				year: 'numeric',
				month: 'short',
				day: 'numeric'
			});
		} catch {
			return iso;
		}
	}
</script>

<section class="section">
	<div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
		<div class="space-y-3">
			<p class="eyebrow">Blog</p>
			<h2 class="section-title">Últimos artículos</h2>
			<p class="text-zinc-600 dark:text-zinc-400 text-base max-w-lg">
				Guías prácticas sobre desarrollo web, TypeScript, arquitectura y cómo trabajar con agentes.
			</p>
		</div>

		<a
			href="/blog"
			class="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-500 transition"
		>
			Ver todos los artículos
			<ArrowRight class="w-4 h-4" />
		</a>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
		{#each articles as article}
			<article class="group relative rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden hover:border-cyan-500/40 dark:hover:border-cyan-500/40 transition-all shadow-sm hover:shadow-xl hover:shadow-cyan-500/5 flex flex-col">
				{#if article.banner}
					<a href={`/blog/${article.slug}`} class="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 block">
						<img
							src={article.banner}
							alt={article.title}
							loading="lazy"
							class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
						/>
					</a>
				{/if}

				<div class="p-6 flex-1 flex flex-col justify-between space-y-4">
					<div class="space-y-3">
						<!-- Badges: Lang & First Tag -->
						<div class="flex items-center gap-2">
							<span class="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
								{article.lang.toUpperCase()}
							</span>
							{#if article.tags?.[0]}
								<span class="text-xs font-medium px-2 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
									#{article.tags[0]}
								</span>
							{/if}
						</div>

						<h3 class="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
							<a href={`/blog/${article.slug}`}>
								{article.title}
							</a>
						</h3>

						<p class="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
							{article.description}
						</p>
					</div>

					<!-- Metadata footer -->
					<div class="pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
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
				</div>
			</article>
		{/each}
	</div>
</section>
