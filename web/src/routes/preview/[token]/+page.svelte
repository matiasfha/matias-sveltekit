<script lang="ts">
	import type { PageData } from './$types.js';
	import ArticlePage from '../../blog/[slug]/+page.svelte';

	let { data }: { data: PageData } = $props();
	const isScheduled = $derived(
		data.article.status === 'published' && data.article.publishedAt > new Date().toISOString()
	);
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300">
	Vista previa:
	{#if isScheduled}
		programado para {new Date(data.article.publishedAt).toLocaleString('es-CL')}.
	{:else if data.article.status === 'draft'}
		borrador, aún no publicado.
	{:else}
		este artículo ya está publicado.
	{/if}
</div>

<ArticlePage {data} />
