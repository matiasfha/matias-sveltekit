<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterForm from '$components/NewsletterForm.svelte';
	import { page } from '$app/state';
	import { SOCIAL } from '#lib/site.ts';
	import { youtubeId } from '#lib/youtube.ts';
	import { PRODUCTS_LIVE } from '#lib/products.ts';

	let { data } = $props();
</script>

<Seo
	title="Artículos, newsletter y enlaces | Matías Hernández"
	description="Lo último que publiqué, el newsletter y cómo trabajar conmigo."
	canonical="https://matiashernandez.dev/links"
/>

{#snippet list(posts: typeof data.posts, label: string)}
	<ul class="space-y-3" aria-label={label}>
		{#each posts as post (post.slug)}
			{@const shortId = youtubeId(post.shortUrl)}
			<li class="card flex items-center gap-4 p-4">
				{#if shortId}
					<a href="https://youtube.com/shorts/{shortId}" target="_blank" rel="noopener noreferrer" class="shrink-0">
						<img
							src="https://i.ytimg.com/vi/{shortId}/mqdefault.jpg"
							alt="Ver el Short"
							class="h-20 w-12 rounded-md object-cover"
							loading="lazy"
						/>
					</a>
				{/if}
				<a href="/blog/{post.slug}" class="font-semibold text-zinc-900 hover:underline dark:text-white">{post.title}</a>
			</li>
		{/each}
	</ul>
{/snippet}

<section class="mx-auto max-w-lg space-y-8 py-10">
	<div class="space-y-3 text-center">
		<img
			src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_192/https://matiashernandez.dev/me-optimized.png"
			alt="Matías Hernández"
			width="96"
			height="96"
			class="mx-auto h-24 w-24 rounded-full object-cover object-top"
		/>
		<h1 class="text-2xl font-black text-zinc-900 dark:text-white">Matías Hernández</h1>
		<p class="text-zinc-600 dark:text-zinc-400">IA para developers, en español. Sin humo.</p>
	</div>

	{#if data.posts.length}
		{@render list(data.posts.slice(0, 3), 'Últimos artículos')}
	{:else}
		<p class="text-center text-zinc-600 dark:text-zinc-400">
			El primer artículo de esta etapa viene pronto. Mientras, lee el <a href="/blog/archivo" class="underline">archivo</a>.
		</p>
	{/if}

	{#if page.data.newsletterEnabled}
		<div class="card space-y-3">
			<p class="font-bold text-zinc-900 dark:text-white">Una guía práctica por semana</p>
			<NewsletterForm tag="links" source="/links" compact buttonLabel="Suscríbete" />
		</div>
	{/if}

	{#if data.posts.length > 3}
		{@render list(data.posts.slice(3), 'Más artículos')}
	{/if}

	<nav class="grid gap-2 text-center" aria-label="Más">
		<a href="/skills" class="btn-secondary">Skills para agentes</a>
		<a href="/cursos" class="btn-secondary">{PRODUCTS_LIVE ? 'Cursos y talleres' : 'Cursos'}</a>
		<a href="/trabaja-conmigo" class="link-quiet justify-center">Trabaja conmigo</a>
		<a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" class="link-quiet justify-center">YouTube</a>
	</nav>
</section>
