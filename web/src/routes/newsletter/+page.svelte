<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterForm from '$components/NewsletterForm.svelte';

	const youGet = [
		'Un correo por semana.',
		'Lo que aprendo trabajando con agentes en código de producción: flujos, prompts, CLAUDE.md, evals y errores.',
		'Fundamentos de React, TypeScript y arquitectura que importan más ahora que la IA escribe código.',
		'Acceso anticipado al escáner Ley 21.719 y a los recursos que publique.'
	];
</script>

<Seo
	title="Newsletter — Ingeniería AI-native, cada semana"
	description="Un correo semanal en español sobre cómo trabajar con agentes de IA en código de producción."
	canonical="https://matiashernandez.dev/newsletter"
/>

<section class="mx-auto max-w-3xl py-12 md:py-20">
	<p class="eyebrow">Newsletter</p>
	<h1 class="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		Ingeniería AI-native, cada semana.
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		Para desarrolladores y líderes técnicos que quieren usar agentes en serio, no como demo.
	</p>

	<ul class="mt-8 space-y-3">
		{#each youGet as item}
			<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
				<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>
				{item}
			</li>
		{/each}
	</ul>

	<div class="card mt-10">
		<NewsletterForm source="/newsletter" />
		<p class="mt-3 text-xs text-zinc-500">Sin spam. Te das de baja con un clic.</p>
	</div>
</section>
