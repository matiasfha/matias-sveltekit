<script lang="ts">
	// The parts of a series, in order, with their number written by hand. The current one carries the marker stroke.
	import { seriesHref } from '#lib/series.ts';
	import HandNumber from './HandNumber.svelte';

	type Part = { slug: string; title: string; part: number; current: boolean };
	let {
		name,
		parts,
		upcoming = null,
		lang = 'es'
	}: {
		name: string;
		parts: Part[];
		upcoming?: { part: number | null; publishedAt: string } | null;
		lang?: string;
	} = $props();
	const es = $derived(lang !== 'en');
	const date = $derived(
		upcoming
			? new Date(upcoming.publishedAt).toLocaleDateString(es ? 'es-CL' : 'en-US', { day: 'numeric', month: 'long', timeZone: 'America/Santiago' })
			: ''
	);
</script>

<nav aria-labelledby="series-title">
	<h2 id="series-title" class="text-2xl font-black tracking-tight text-zinc-900 dark:text-white">
		<a href={seriesHref(name)} class="underline-offset-4 hover:underline">{name}</a>
	</h2>
	<ol class="mt-6">
		{#each parts as part (part.slug)}
			<li class="border-t border-zinc-200 dark:border-zinc-800">
				<a
					href="/blog/{part.slug}"
					aria-current={part.current ? 'page' : undefined}
					class="group grid grid-cols-[3rem_1fr] items-center gap-4 py-4"
				>
					<HandNumber
						value={part.part}
						class="h-9 justify-self-center {part.current ? 'text-cyan-500 dark:text-cyan-400' : 'text-zinc-400 dark:text-zinc-600'}"
					/>
					<span>
						<span class="sr-only">{es ? 'Parte' : 'Part'} {part.part}:</span>
						<span class="font-semibold leading-snug text-zinc-900 underline-offset-4 group-hover:underline dark:text-white">{part.title}</span>
						{#if part.current}
							<span class="block text-sm text-zinc-600 dark:text-zinc-400">{es ? 'Estás aquí' : 'You are here'}</span>
						{/if}
					</span>
				</a>
			</li>
		{/each}
		{#if upcoming}
			<li class="grid grid-cols-[3rem_1fr] items-center gap-4 border-t border-zinc-200 py-4 dark:border-zinc-800">
				<HandNumber value={upcoming.part ?? parts.length + 1} class="h-9 justify-self-center text-zinc-300 dark:text-zinc-800" />
				<p class="text-zinc-600 dark:text-zinc-400">
					<span class="sr-only">{es ? 'Parte' : 'Part'} {upcoming.part ?? parts.length + 1}:</span>
					{es ? `Sale el ${date}` : `Out on ${date}`}
				</p>
			</li>
		{/if}
	</ol>
</nav>
