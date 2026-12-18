<script lang="ts">
	const themes = [
		{
			title: 'AI-native en producción',
			text: 'Cómo trabajar con agentes en código real: flujos, CLAUDE.md, revisión, testing, evals y guardrails en CI.'
		},
		{
			title: 'Fundamentos que importan más con IA',
			text: 'React, TypeScript y arquitectura. Si un agente escribe el código, tú tienes que saber revisarlo.'
		},
		{
			title: 'Construyendo en público',
			text: 'El negocio, las herramientas y los errores, contados mientras pasan.'
		}
	];
</script>

<section class="section">
	<div class="mb-10 space-y-3">
		<p class="eyebrow">De qué escribo</p>
		<h2 class="section-title">Tres temas, todas las semanas</h2>
	</div>
	<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
		{#each themes as theme, i}
			<div class="card">
				<p class="font-mono text-sm text-cyan-700 dark:text-cyan-400">0{i + 1}</p>
				<h3 class="mt-3 text-xl font-bold text-zinc-900 dark:text-white">{theme.title}</h3>
				<p class="mt-2 text-zinc-600 dark:text-zinc-400">{theme.text}</p>
			</div>
		{/each}
	</div>
</section>
