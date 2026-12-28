<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import { page } from '$app/state';
	import { seriesSlug } from '#lib/series.ts';

	let { data } = $props();
	const fmt = (iso: string | null) =>
		iso ? new Date(iso).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
	const liveCount = $derived(data.parts.filter((p) => p.live).length);
</script>

<Seo
	title="Serie: {data.name}"
	description="Todas las partes de la serie «{data.name}», en orden."
	canonical="https://matiashernandez.dev/blog/serie/{seriesSlug(data.name)}"
/>

<section class="max-w-3xl py-12 md:py-16">
	<p class="eyebrow">Serie</p>
	<h1 class="mt-3 text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		{data.name}
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		{#if data.parts.length}
			{liveCount} de {data.parts.length} partes publicadas. Léelas en orden.
		{:else}
			La serie empieza pronto. Suscríbete y te llega cada parte el día que sale.
		{/if}
	</p>
</section>

{#if data.parts.length}
	<section class="section max-w-3xl">
		<ol class="space-y-4">
			{#each data.parts as part, i (part.slug)}
				<li class="card flex gap-5 {part.live ? '' : 'opacity-70'}">
					<span class="text-2xl font-black text-zinc-400 dark:text-zinc-600">{part.part ?? i + 1}</span>
					<div class="space-y-1">
						{#if part.live}
							<a href="/blog/{part.slug}" class="text-lg font-bold text-zinc-900 hover:underline dark:text-white">
								{part.title}
							</a>
							{#if part.description}<p class="text-sm text-zinc-600 dark:text-zinc-400">{part.description}</p>{/if}
						{:else}
							<!-- Titles of scheduled posts stay private until they go out. -->
							<p class="text-lg font-bold text-zinc-900 dark:text-white">Próximamente</p>
							<p class="text-sm text-zinc-600 dark:text-zinc-400">Sale el {fmt(part.publishedAt)}</p>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</section>
{/if}

{#if page.data.newsletterEnabled}
	<section class="section"><NewsletterBox tag="series" title="No te pierdas la próxima parte" /></section>
{/if}
