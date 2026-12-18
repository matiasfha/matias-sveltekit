<script lang="ts">
	import NewsletterForm from './NewsletterForm.svelte';

	let {
		title = 'Ingeniería AI-native, cada semana',
		description = 'Un correo a la semana sobre cómo trabajar con agentes en código de producción: flujos reales, errores, métricas y lo que sí funciona. En español.'
	}: { title?: string; description?: string } = $props();
</script>

<aside class="card md:p-10" aria-labelledby="newsletter-box-title">
	<div class="grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
		<div class="space-y-3">
			<p class="eyebrow">Newsletter</p>
			<h2 id="newsletter-box-title" class="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
				{title}
			</h2>
			<p class="text-zinc-600 dark:text-zinc-400">{description}</p>
		</div>
		<div class="space-y-2">
			<NewsletterForm />
			<p class="text-xs text-zinc-500">Sin spam. Te das de baja con un clic.</p>
		</div>
	</div>
</aside>
