<script lang="ts">
	// "Serie: Ley 21.719 · parte 2 de 6" with prev/next; the series name links to its hub.
	import { seriesHref } from '#lib/series.ts';
	type Link = { href: string; title: string } | null;
	let {
		name,
		part,
		total,
		prev = null,
		next = null,
		lang = 'es'
	}: { name: string; part: number; total: number; prev?: Link; next?: Link; lang?: string } = $props();
	const es = $derived(lang !== 'en');
</script>

<nav aria-label={es ? 'Serie' : 'Series'} class="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
	<p class="eyebrow">
		{es ? 'Serie' : 'Series'}: <a href={seriesHref(name)} class="underline-offset-2 hover:underline">{name}</a> · {es
			? 'parte'
			: 'part'} {part} {es ? 'de' : 'of'} {total}
	</p>
	{#if prev || next}
		<div class="mt-3 grid gap-3 sm:grid-cols-2">
			{#if prev}
				<a href={prev.href} class="rounded-xl p-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900">
					<span class="block text-xs text-zinc-600 dark:text-zinc-400">← {es ? 'Anterior' : 'Previous'}</span>
					<span class="font-semibold text-zinc-900 dark:text-white">{prev.title}</span>
				</a>
			{:else}<span></span>{/if}
			{#if next}
				<a href={next.href} class="rounded-xl p-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900 sm:text-right">
					<span class="block text-xs text-zinc-600 dark:text-zinc-400">{es ? 'Siguiente' : 'Next'} →</span>
					<span class="font-semibold text-zinc-900 dark:text-white">{next.title}</span>
				</a>
			{/if}
		</div>
	{/if}
</nav>
