<script lang="ts">
	import NewsletterForm from './NewsletterForm.svelte';

	let {
		title = 'Ingeniería AI-native, cada semana',
		description = 'Un correo a la semana sobre cómo trabajar con agentes en código de producción: flujos reales, errores, métricas y lo que sí funciona. En español.',
		variant = 'full'
	}: { title?: string; description?: string; variant?: 'full' | 'compact' } = $props();
	const id = $props.id();
</script>

{#if variant === 'compact'}
	<div class="space-y-3" aria-labelledby="{id}-title">
		<p id="{id}-title" class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Newsletter semanal</p>
		<p class="text-sm text-zinc-600 dark:text-zinc-400">Lo que aprendo trabajando con agentes, en tu correo.</p>
		<NewsletterForm compact source="/footer" />
	</div>
{:else}
	<aside class="card md:p-10" aria-labelledby="{id}-title">
		<div class="grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
			<div class="space-y-3">
				<h2 id="{id}-title" class="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
					{title}
				</h2>
				<p class="text-zinc-600 dark:text-zinc-400">{description}</p>
			</div>
			<div class="space-y-2">
				<NewsletterForm />
				<p class="text-xs text-zinc-600 dark:text-zinc-400">Sin spam. Te das de baja con un clic.</p>
			</div>
		</div>
	</aside>
{/if}
