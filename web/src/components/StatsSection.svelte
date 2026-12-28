<script lang="ts">
	import { PODCAST_URL, STATS } from '#lib/site.ts';

	let { stats }: { stats: { articles: number; videos: number } } = $props();

	const items = $derived(
		[
			{ value: stats.articles, label: 'artículos publicados', href: '/blog' },
			{ value: stats.videos, label: 'artículos con video', href: '/blog' },
			{ value: STATS.eggheadLessons, label: 'lecciones en egghead.io', href: 'https://egghead.io/q/resources-by-matias-hernandez' },
			{ value: STATS.podcastEpisodes, label: 'episodios del podcast Café con Tech', href: PODCAST_URL }
		].filter((i): i is typeof i & { value: number } => typeof i.value === 'number' && i.value > 0)
	);
	// Literal classes so Tailwind keeps them.
	const cols: Record<number, string> = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' };
</script>

{#if items.length}
	<section class="section" aria-labelledby="stats-title">
		<h2 id="stats-title" class="section-title">Enseñando en público desde hace años</h2>
		<ul class="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 {cols[items.length]}">
			{#each items as item}
				{@const external = item.href.startsWith('http')}
				<li class="border-t border-zinc-300 pt-5 dark:border-zinc-700">
					<a
						href={item.href}
						target={external ? '_blank' : undefined}
						rel={external ? 'noopener noreferrer' : undefined}
						class="group block"
					>
						<span class="block text-5xl font-black tabular-nums tracking-tight text-zinc-900 dark:text-white">{item.value}</span>
						<span class="mt-2 block text-zinc-600 underline decoration-transparent underline-offset-4 transition-colors group-hover:text-zinc-950 group-hover:decoration-current dark:text-zinc-400 dark:group-hover:text-white">{item.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
{/if}
