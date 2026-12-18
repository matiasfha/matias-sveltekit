<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import NewsletterForm from './NewsletterForm.svelte';
	import { CREDENTIALS } from '$lib/site';
	import { page } from '$app/state';
</script>

<section class="pt-6 pb-16 md:pt-12 md:pb-20">
	<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
		<div class="space-y-6 lg:col-span-7">
			<p class="eyebrow">Matías Hernández · Ingeniería AI-native</p>

			<h1 class="text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
				Ingeniería AI-native para equipos de software en LatAm.
			</h1>

			<p class="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-xl">
				Llevo 17 años construyendo software en producción y enseñando a otros desarrolladores. Hoy ayudo a
				equipos a trabajar con agentes como Claude Code, con procesos, evals y métricas que se pueden mostrar.
			</p>

			<div class="max-w-xl space-y-3 pt-2">
				{#if page.data.newsletterEnabled}
					<p class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
						Recibe cada semana lo que aprendo trabajando con agentes en código real.
					</p>
					<NewsletterForm source="/home-hero" />
				{:else}
					<div class="flex flex-wrap gap-3">
						<a href="/trabaja-conmigo" class="btn-primary">Trabaja conmigo</a>
						<a href="/blog" class="btn-secondary">Lee el blog</a>
					</div>
				{/if}
				{#if page.data.newsletterEnabled}<a
					href="/trabaja-conmigo"
					class="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-cyan-700 transition hover:text-cyan-500 dark:text-cyan-400"
				>
					¿Buscas ayuda para tu equipo? Trabaja conmigo
					<ArrowRight class="h-4 w-4" />
				</a>{/if}
			</div>
		</div>

		<div class="flex justify-center lg:col-span-5">
			<img
				src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_768/https://matiashernandez.dev/me-optimized.png"
				alt="Matías Hernández"
				width="384"
				height="384"
				class="h-72 w-72 rounded-3xl border border-zinc-200 object-cover object-top dark:border-zinc-800 sm:h-80 sm:w-80 md:h-96 md:w-96"
			/>
		</div>
	</div>

	<ul class="mt-14 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-zinc-200/60 pt-6 text-sm text-zinc-600 dark:border-zinc-800/60 dark:text-zinc-400 md:grid-cols-4">
		{#each CREDENTIALS as item}
			<li class="flex items-start gap-2">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>
				{item}
			</li>
		{/each}
	</ul>
</section>
