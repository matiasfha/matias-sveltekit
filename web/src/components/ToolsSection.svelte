<script lang="ts">
	// The two free tools on the home: skills (available) and the scanner (March 2027).
	import Buddy from './Buddy.svelte';
</script>

<section class="section grid gap-x-16 gap-y-12 lg:grid-cols-[3fr_2fr]" aria-label="Herramientas gratuitas">
	<div class="min-w-0">
		<div class="flex items-center gap-5">
			<Buddy class="h-16 w-auto shrink-0 text-zinc-900 dark:text-white" />
			<h2 class="section-title">Skills para tu agente</h2>
		</div>
		<p class="mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
			Los flujos que uso para investigar, escribir, publicar y medir contenido. Son open source y funcionan con Claude
			Code y otros agentes, con tu marca y tu voz.
		</p>
		<pre class="code-surface mt-6"><code>npx skills@latest add matiasfha/skills</code></pre>
		<a href="/skills" class="link-quiet mt-5">Ver qué incluyen las skills</a>
	</div>
	<div class="min-w-0 lg:pt-4">
		<h2 class="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white">Escáner Ley 21.719</h2>
		<p class="mt-3 text-zinc-600 dark:text-zinc-400">
			Una CLI local que te muestra qué datos personales guarda tu código, a qué servicios los envía y si salen de Chile.
			Sale en marzo de 2027.
		</p>
		<a href="/escaner-ley-21719" class="link-quiet mt-5">Conocer el escáner</a>
	</div>
</section>
