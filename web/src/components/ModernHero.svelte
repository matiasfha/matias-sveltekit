<script lang="ts">
	import NewsletterForm from './NewsletterForm.svelte';
	import HomeReader, { type ReaderPost } from './HomeReader.svelte';
	import { CREDENTIALS } from '#lib/site.ts';
	import { page } from '$app/state';
	import { FEATURED_SERIES, seriesHref } from '#lib/series.ts';

	let {
		posts,
		upcoming,
		archivedCount
	}: {
		posts: ReaderPost[];
		upcoming: { part: number | null; publishedAt: string } | null;
		archivedCount: number;
	} = $props();
</script>

<section class="grid grid-cols-1 gap-x-16 gap-y-12 pb-16 pt-2 md:pb-20 md:pt-10 lg:grid-cols-2">
	<div class="min-w-0 space-y-5">
		<h1 class="rise text-[2rem] font-black leading-[1.08] tracking-tight text-zinc-900 dark:text-white sm:text-5xl xl:text-6xl">
			Aprende a trabajar con IA como ingeniero, no como usuario de chat.
		</h1>

		<p style="--i:1" class="rise max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
			Cada semana publico una guía práctica, en español, para developers que ya usan IA y quieren entender y dominar lo
			que hay detrás.
		</p>

		<!-- One primary action + one quiet link. Must stay above the fold on a phone. -->
		<div style="--i:2" class="rise max-w-xl space-y-4 pt-1">
			{#if page.data.newsletterEnabled}
				<NewsletterForm source="/home-hero" tag="home" />
			{:else}
				<a href="/blog" class="btn-primary">Lee el blog</a>
			{/if}
		</div>

		<div style="--i:3" class="rise flex max-w-xl items-start gap-5 pt-6">
			<img
				src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_240/https://matiashernandez.dev/me-optimized.png"
				alt="Retrato de Matías Hernández"
				width="112"
				height="112"
				class="h-28 w-28 shrink-0 rounded-2xl bg-zinc-100 object-cover object-top dark:bg-zinc-900"
			/>
			<ul class="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400" aria-label="Trayectoria">
				{#each CREDENTIALS as item}
					<li>{item}</li>
				{/each}
			</ul>
		</div>
	</div>

	<div style="--i:1" class="rise min-w-0">
		{#if posts.length}
			<HomeReader {posts} {upcoming} />
		{/if}
		<p class="mt-5 flex flex-wrap gap-x-6 gap-y-2">
			<a href={seriesHref(FEATURED_SERIES)} class="link-quiet">Ver la serie completa</a>
			<a href="/blog" class="link-quiet">Todos los artículos</a>
			{#if archivedCount > 0}<a href="/blog/archivo" class="link-quiet">Archivo ({archivedCount})</a>{/if}
		</p>
	</div>
</section>
