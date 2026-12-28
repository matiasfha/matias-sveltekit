<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import NewsletterForm from './NewsletterForm.svelte';
	import { CREDENTIALS } from '#lib/site.ts';
	import { page } from '$app/state';
	import { FEATURED_SERIES, seriesHref } from '#lib/series.ts';
</script>

<section class="pt-2 pb-16 md:pt-12 md:pb-20">
	<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
		<div class="space-y-5 lg:col-span-7">

			<h1 class="rise text-[2rem] font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
				Aprende a trabajar con IA como ingeniero, no como usuario de chat.
			</h1>

			<p style="--i:1" class="rise max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg lg:text-xl">
				Llevo casi dos décadas construyendo software en producción. Cada semana publico una guía práctica, en
				español, para developers que ya usan IA y quieren entender y dominar lo que hay detrás.
			</p>

			<!-- One primary action + one quiet link. Must stay above the fold on a phone. -->
			<div style="--i:2" class="rise max-w-xl space-y-4 pt-1">
				{#if page.data.newsletterEnabled}
					<NewsletterForm source="/home-hero" tag="home" buttonLabel="Suscríbete" />
					<a href={seriesHref(FEATURED_SERIES)} class="link-quiet">
						Empieza por la serie
						<ArrowRight class="h-4 w-4" aria-hidden="true" />
					</a>
				{:else}
					<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
						<a href="/blog" class="btn-primary">Lee el blog</a>
						<a href={seriesHref(FEATURED_SERIES)} class="link-quiet">
							Empieza por la serie <ArrowRight class="h-4 w-4" aria-hidden="true" />
						</a>
					</div>
				{/if}
			</div>

			<ul style="--i:3" class="rise max-w-2xl space-y-1.5 pt-2 text-sm text-zinc-600 dark:text-zinc-400" aria-label="Trayectoria">
				{#each CREDENTIALS as item}
					<li>{item}</li>
				{/each}
			</ul>
		</div>

		<div class="flex justify-center lg:col-span-5">
			<img
				src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_768/https://matiashernandez.dev/me-optimized.png"
				alt="Retrato de Matías Hernández"
				width="384"
				height="384"
				style="--i:1" class="rise h-64 w-64 rounded-3xl border border-zinc-200 object-cover object-top dark:border-zinc-800 sm:h-80 sm:w-80 md:h-96 md:w-96"
			/>
		</div>
	</div>

</section>
