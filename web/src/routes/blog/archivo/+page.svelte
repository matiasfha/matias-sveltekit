<script lang="ts">
	import type { PageData } from './$types.js';
	import Seo from '$components/Seo.svelte';
	import ArticleList from '$components/ArticleList.svelte';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Archivo: JavaScript, React y TypeScript | Matías Hernández"
	description="Artículos anteriores sobre JavaScript, React, TypeScript y carrera, en español e inglés. Pueden estar desactualizados."
	canonical="https://matiashernandez.dev/blog/archivo"
/>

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
