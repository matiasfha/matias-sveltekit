<script lang="ts">
	import { THEMES as themes } from '$lib/site';
</script>

<section class="section">
	<h2 class="section-title">Tres temas, todas las semanas</h2>
	<dl class="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
		{#each themes as theme}
			<div class="border-t border-zinc-300 pt-5 dark:border-zinc-700">
				<dt class="text-xl font-bold text-zinc-900 dark:text-white">{theme.title}</dt>
				<dd class="mt-2 text-zinc-600 dark:text-zinc-400">{theme.text}</dd>
			</div>
		{/each}
	</dl>
</section>
