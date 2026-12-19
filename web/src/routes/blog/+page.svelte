<script lang="ts">
	import type { PageData } from './$types.js';
	import ArticleList from '$components/ArticleList.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Blog | Matías Hernández</title>
	<meta
		name="description"
		content="Artículos sobre desarrollo web, TypeScript, arquitectura y cómo trabajar con agentes de IA."
	/>
	<link rel="canonical" href="https://matiashernandez.dev/blog" />
</svelte:head>

<ArticleList
	{data}
	mode="current"
	title="Blog"
	intro="Guías prácticas sobre desarrollo web, TypeScript, arquitectura y cómo trabajar con agentes."
>
	{#snippet header()}
		{#if data.archivedCount > 0 && data.articles.length > 0}
			<a href="/blog/archivo" class="link-quiet">Ver el archivo ({data.archivedCount} artículos) →</a>
		{/if}
	{/snippet}
	{#snippet empty()}
		<div class="rounded-3xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-800 space-y-3">
			<h2 class="text-xl font-bold text-zinc-900 dark:text-white">Pronto, el primer artículo de esta etapa</h2>
			<p class="mx-auto max-w-md text-zinc-600 dark:text-zinc-400">
				Mientras tanto, revisa el archivo: casi una década de artículos sobre JavaScript, React y TypeScript.
			</p>
			{#if data.archivedCount > 0}
				<a href="/blog/archivo" class="btn-secondary inline-flex">Ver el archivo</a>
			{/if}
		</div>
	{/snippet}
</ArticleList>
