<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterForm from '$components/NewsletterForm.svelte';

	const youGet = [
		'Un correo por semana.',
		'Lo que aprendo trabajando con agentes en código de producción: flujos, prompts, CLAUDE.md, evals y errores.',
		'Fundamentos de React, TypeScript y arquitectura que importan más ahora que la IA escribe código.',
		'Acceso anticipado al escáner Ley 21.719, al kit y a los talleres antes que nadie.'
	];
</script>

<Seo
	title="Newsletter — Una guía práctica por semana"
	description="Una guía práctica por semana sobre IA para developers, en español. Sin humo."
	canonical="https://matiashernandez.dev/newsletter"
/>

<section class="mx-auto max-w-3xl py-12 md:py-20">
	<h1 class="text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		Una guía práctica por semana sobre IA para developers.
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		En español, para developers que ya usan IA y quieren ir más allá del chat. Sin humo.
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
		<NewsletterForm source="/newsletter" tag="newsletter" />
	</div>
</section>
