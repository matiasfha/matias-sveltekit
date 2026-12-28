<script lang="ts">
	import { page } from '$app/state';
	import NewsletterForm from './NewsletterForm.svelte';
	import type { SignupTag } from '#lib/newsletter.ts';
	import { SOCIAL } from '#lib/site.ts';

	let { name, expected, tag, source }: { name: string; expected: string; tag: SignupTag; source: string } = $props();
</script>

<div class="card space-y-3">
	<p class="eyebrow">Lista de espera · {expected}</p>
	<p class="text-lg font-bold text-zinc-900 dark:text-white">{name}</p>
	{#if page.data.newsletterEnabled}
		<p class="text-sm text-zinc-600 dark:text-zinc-400">Déjame tu correo y te aviso el día que abra.</p>
		<NewsletterForm {tag} {source} buttonLabel="Avísame" />
	{:else}
		<p class="text-sm text-zinc-600 dark:text-zinc-400">Sígueme en LinkedIn para enterarte cuando abra.</p>
		<a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" class="btn-secondary">Seguir en LinkedIn</a>
	{/if}
</div>
