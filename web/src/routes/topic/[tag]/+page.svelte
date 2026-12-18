<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';
	import ArticleCard from '$components/ArticleCard.svelte';

	let { data }: { data: PageData } = $props();

	const label = $derived(data.tag.replace(/(^\w)|(\s+\w)/g, (l) => l.toUpperCase()));
</script>

<Seo
	title={`Artículos sobre ${label}`}
	description={`Artículos, tutoriales y artículos invitados sobre ${label}.`}
	canonical={`https://matiashernandez.dev/topic/${data.tag.toLowerCase()}`}
	keywords={[label, `Aprende ${label}`, `Learn ${label}`]}
/>

<section class="max-w-3xl py-12 md:py-16">
	<h1 class="text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">{label}</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		{data.posts.length} artículos{data.guest.length ? ` y ${data.guest.length} artículos invitados` : ''}.
		<a href="/blog" class="link-quiet">Ver todo el blog →</a>
	</p>
</section>

{#if data.posts.length}
	<section class="section">
		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
			{#each data.posts as post (post.slug)}
				<ArticleCard
					href="/blog/{post.slug}"
					title={post.title}
					summary={post.description}
					date={post.publishedAt}
					hasVideo={!!post.youtubeUrl}
					lang={post.lang}
				/>
			{/each}
		</div>
	</section>
{:else}
	<p class="text-zinc-600 dark:text-zinc-400">
		Todavía no hay artículos con este tema. <a href="/blog" class="link-quiet">Explora el blog →</a>
	</p>
{/if}

{#if data.guest.length}
	<section class="section">
		<h2 class="section-title mb-8">Artículos invitados</h2>
		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
			{#each data.guest as item (item.url)}
				<ArticleCard
					href={item.url}
					title={item.title}
					summary={item.description ?? ''}
					date={item.published_at ?? ''}
					badge={item.tag}
				/>
			{/each}
		</div>
	</section>
{/if}
