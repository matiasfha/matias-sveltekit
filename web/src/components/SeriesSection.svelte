<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import { seriesHref, type SeriesPart } from '#lib/series.ts';

	let { name, parts }: { name: string; parts: SeriesPart[] } = $props();
	const fmt = (iso: string) => new Date(iso).toLocaleDateString('es-CL', { day: 'numeric', month: 'long' });
</script>

<section class="section">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div class="space-y-2">
			<p class="eyebrow">La serie</p>
			<h2 class="section-title">{name}</h2>
		</div>
		<a href={seriesHref(name)} class="link-quiet">Ver la serie <ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
	</div>
	{#if parts.length}
		<ol class="mt-8 grid gap-4 md:grid-cols-3">
			{#each parts.slice(0, 6) as part, i (part.slug)}
				<li class="border-t border-zinc-300 pt-4 dark:border-zinc-700">
					<p class="text-sm font-semibold text-zinc-500">Parte {part.part ?? i + 1}</p>
					{#if part.live}
						<a href="/blog/{part.slug}" class="mt-1 block font-bold text-zinc-900 hover:underline dark:text-white">{part.title}</a>
					{:else}
						<p class="mt-1 font-bold text-zinc-600 dark:text-zinc-400">Sale el {fmt(part.publishedAt!)}</p>
					{/if}
				</li>
			{/each}
		</ol>
	{:else}
		<p class="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
			Una serie para ir más allá de chatear con un agente: contexto, revisión, testing y CI. Empieza pronto.
		</p>
	{/if}
</section>
