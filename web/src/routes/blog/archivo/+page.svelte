<script lang="ts">
	import type { PageData } from './$types.js';
	import ArticleList from '$components/ArticleList.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Archivo | Matías Hernández</title>
	<meta
		name="description"
		content="Artículos anteriores sobre JavaScript, React, TypeScript y carrera, en español e inglés. Pueden estar desactualizados."
	/>
	<link rel="canonical" href="https://matiashernandez.dev/blog/archivo" />
</svelte:head>

<ArticleList
	{data}
	mode="archive"
	title="Archivo"
	intro="Artículos anteriores, en español e inglés. Algunos pueden estar desactualizados."
>
	{#snippet header()}
		<a href="/blog" class="link-quiet">← Artículos recientes</a>
	{/snippet}
</ArticleList>
