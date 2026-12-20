<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import NewsletterForm from './NewsletterForm.svelte';
	import { CREDENTIALS } from '$lib/site';
	import { page } from '$app/state';
</script>

<section class="pt-2 pb-16 md:pt-12 md:pb-20">
	<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
		<div class="space-y-5 lg:col-span-7">

			<h1 class="rise text-[2rem] font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
				Ingeniería AI-native para equipos de software en LatAm.
			</h1>

			<p style="--i:1" class="rise max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg lg:text-xl">
				Llevo casi dos décadas construyendo software en producción y enseñando a otros desarrolladores. Hoy ayudo a
				equipos a trabajar con agentes como Claude Code, con procesos, evals y métricas que se pueden mostrar.
			</p>

			<!-- One primary action + one quiet link. Must stay above the fold on a phone. -->
			<div style="--i:2" class="rise max-w-xl space-y-4 pt-1">
				{#if page.data.newsletterEnabled}
					<p class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
						Recibe cada semana lo que aprendo trabajando con agentes en código real.
					</p>
					<NewsletterForm source="/home-hero" tag="home" />
					<a href="/trabaja-conmigo" class="link-quiet">
						¿Buscas ayuda para tu equipo? Trabaja conmigo
						<ArrowRight class="h-4 w-4" aria-hidden="true" />
					</a>
				{:else}
					<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
						<a href="/trabaja-conmigo" class="btn-primary">Trabaja conmigo</a>
						<a href="/blog" class="link-quiet">Lee el blog <ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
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
