<script lang="ts">
	// Signup inside the article, after its first section. Spanish posts only: the newsletter is in Spanish.
	import Buddy from './Buddy.svelte';
	import NewsletterForm from './NewsletterForm.svelte';

	let { upcoming = null }: { upcoming?: { part: number | null; publishedAt: string } | null } = $props();
	let status = $state<'idle' | 'sending' | 'done' | 'error'>('idle');
	const date = $derived(
		upcoming
			? new Date(upcoming.publishedAt).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', timeZone: 'America/Santiago' })
			: ''
	);
</script>

<aside class="my-14 max-w-3xl border-y border-zinc-200 py-8 dark:border-zinc-800" aria-labelledby="inline-signup">
	<div class="mb-5 flex items-center gap-5">
		<Buddy mood={status === 'done' ? 'ok' : status === 'error' ? 'duda' : 'hola'} class="h-16 w-auto shrink-0 text-zinc-900 dark:text-white" />
		<div>
			<p id="inline-signup" class="text-xl font-extrabold leading-snug tracking-tight text-zinc-900 dark:text-white">
				{#if upcoming}
					{upcoming.part ? `La parte ${upcoming.part}` : 'La próxima parte'} sale el {date}. Recíbela en tu correo.
				{:else}
					Recibe la próxima guía en tu correo
				{/if}
			</p>
			<p class="mt-1 text-zinc-600 dark:text-zinc-400">Una por semana, sobre IA para developers. Gratis.</p>
		</div>
	</div>
	<NewsletterForm tag="post-inline" buttonLabel="Suscríbete" bind:status />
</aside>
