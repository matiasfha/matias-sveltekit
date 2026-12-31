<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import type { SignupTag } from '#lib/newsletter.ts';
	import { track } from '#lib/analytics.ts';
	import { FEATURED_SERIES, seriesHref } from '#lib/series.ts';
	import type { Snippet } from 'svelte';

	let {
		source = page.url.pathname,
		lang = 'es',
		buttonLabel = lang === 'es' ? 'Suscríbete' : 'Subscribe',
		compact = false,
		tag,
		done,
		status = $bindable('idle')
	}: {
		source?: string;
		/** Language of the form's own text; the newsletter is always in Spanish. */
		lang?: string;
		buttonLabel?: string;
		compact?: boolean;
		/** Kit tag for this placement. */
		tag: SignupTag;
		/** Replaces the default success message (no welcome email on Kit's free plan). */
		done?: Snippet;
		/** Bind to react to the result (the character next to the form does). */
		status?: 'idle' | 'sending' | 'done' | 'error';
	} = $props();

	let message = $state('');
	const es = $derived(lang === 'es');
	const id = $props.id();
</script>

{#if status === 'done'}
	<p class="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm text-zinc-800 dark:text-zinc-200" role="status">
		{#if done}
			{@render done()}
		{:else if !es}
			You're in. The first email is on its way; meanwhile, start with
			<a href={seriesHref(FEATURED_SERIES)} hreflang="es" class="font-semibold underline">the series</a> (in Spanish).
		{:else}
			Listo, ya estás suscrito. Mientras llega el primer correo, empieza por
			<a href={seriesHref(FEATURED_SERIES)} class="font-semibold underline">la serie</a>.
		{/if}
	</p>
{:else}
	<form
		method="POST"
		action="/newsletter?/subscribe"
		class="flex w-full flex-col gap-3 {compact ? '' : 'sm:flex-row'}"
		use:enhance={() => {
			status = 'sending';
			return async ({ result }) => {
				if (result.type === 'success') {
					status = 'done';
					track('Signup', { tag });
				} else {
					status = 'error';
					// The server answers in Spanish.
					message = !es
						? "We couldn't sign you up. Check your email address and try again in a few minutes."
						: result.type === 'failure' && typeof result.data?.error === 'string'
							? result.data.error
							: 'No pudimos registrarte ahora. Intenta de nuevo en unos minutos.';
				}
			};
		}}
	>
		<input type="hidden" name="source" value={source} />
		<input type="hidden" name="tag" value={tag} />
		<div class="hidden" aria-hidden="true">
			<label>No llenar <input type="text" name="website" tabindex="-1" autocomplete="off" /></label>
		</div>
		<label for="{id}-email" class="sr-only">{es ? 'Tu correo' : 'Your email'}</label>
		<input
			id="{id}-email"
			type="email"
			name="email"
			required
			autocomplete="email"
			placeholder={es ? 'tu@correo.com' : 'you@email.com'}
			class="min-w-0 flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
		/>
		<button type="submit" class="btn-primary whitespace-nowrap" disabled={status === 'sending'}>
			{status === 'sending' ? (es ? 'Enviando…' : 'Sending…') : buttonLabel}
		</button>
	</form>
	<p class="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
		{es ? 'Sin spam, te das de baja con un clic. Lee la' : 'No spam, unsubscribe with one click. Read the'}
		<a href="/privacidad" class="underline hover:text-zinc-900 dark:hover:text-white">{es ? 'política de privacidad' : 'privacy policy'}</a>.
	</p>
	{#if status === 'error'}
		<p class="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">{message}</p>
	{/if}
{/if}
