<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';
	import ArticleCard from '$components/ArticleCard.svelte';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Artículos invitados | Matías Hernández"
	keywords={['Artículos', 'Tech writing', 'Tutoriales', 'React', 'TypeScript', 'Svelte']}
	description="Artículos que he escrito para otras publicaciones sobre React, TypeScript y desarrollo web."
	canonical="https://matiashernandez.dev/articles"
/>

<section class="max-w-3xl py-12 md:py-16">
	<h1 class="text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		Artículos invitados
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		Lo que he escrito para otras publicaciones. Cada enlace abre el artículo en su sitio original.
		<a href="/blog" class="link-quiet">Ir al blog →</a>
	</p>
</section>

<section class="section">
	{#if data.articles.length}
		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
			{#each data.articles as item (item.url)}
				<ArticleCard
					href={item.url}
					title={item.title}
					summary={item.description ?? ''}
					date={item.published_at ?? ''}
					badge={item.tag}
					banner={item.image}
				/>
			{/each}
		</div>
	{:else}
		<p class="text-zinc-600 dark:text-zinc-400">No pude cargar los artículos ahora. Vuelve en un rato.</p>
	{/if}
</section>
