<script lang="ts">
	// Shared callout: scanner promo, archive banner ("Parte del archivo…"), translation notice.
	import type { Snippet } from 'svelte';

	let {
		title,
		action = null,
		tone = 'neutral',
		children
	}: {
		title?: string;
		action?: { href: string; label: string } | null;
		tone?: 'neutral' | 'accent';
		children?: Snippet;
	} = $props();
</script>

<aside
	class="flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 {tone ===
	'accent'
		? 'border-cyan-500/30 bg-cyan-50 dark:bg-cyan-950/30'
		: 'border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60'}"
>
	<div class="space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
		{#if title}<p class="font-semibold text-zinc-900 dark:text-white">{title}</p>{/if}
		{@render children?.()}
	</div>
	{#if action}
		<a href={action.href} class="link-quiet shrink-0">{action.label} →</a>
	{/if}
</aside>
