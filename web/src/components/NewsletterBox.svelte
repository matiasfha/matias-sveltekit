<script lang="ts">
	import NewsletterForm from './NewsletterForm.svelte';
	import type { SignupTag } from '#lib/newsletter.ts';

	let {
		title = 'Una guía práctica por semana',
		description = 'Sobre cómo trabajar con IA en código real, en español. La lees en unos minutos y te das de baja cuando quieras.',
		variant = 'full',
		tag
	}: { title?: string; description?: string; variant?: 'full' | 'compact'; tag: SignupTag } = $props();
	const id = $props.id();
</script>

{#if variant === 'compact'}
	<div class="space-y-3" aria-labelledby="{id}-title">
		<p id="{id}-title" class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Newsletter semanal</p>
		<p class="text-sm text-zinc-600 dark:text-zinc-400">Una guía práctica por semana sobre IA para developers. Sin humo.</p>
		<NewsletterForm compact source="/footer" {tag} />
	</div>
{:else}
	<aside class="card md:p-10" aria-labelledby="{id}-title">
		<div class="grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
			<div class="min-w-0 space-y-3">
				<h2 id="{id}-title" class="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
					{title}
				</h2>
				<p class="text-zinc-600 dark:text-zinc-400">{description}</p>
			</div>
			<div class="min-w-0 space-y-2">
				<NewsletterForm {tag} />
			</div>
		</div>
	</aside>
{/if}
