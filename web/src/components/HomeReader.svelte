<script lang="ts" module>
	export type ReaderPost = {
		slug: string;
		title: string;
		opening: string;
		series: string | null;
		part: number | null;
		minutes: string | null;
		publishedAt: string;
	};
</script>

<script lang="ts">
	// The latest posts, readable on the home: pick one, read how it starts, continue on its page.
	// Every opening is in the HTML (hidden until picked), so it works for search engines too.
	import HandNumber from './HandNumber.svelte';

	let {
		posts,
		upcoming = null
	}: { posts: ReaderPost[]; upcoming?: { part: number | null; publishedAt: string } | null } = $props();

	// Oldest first, so the parts read 1, 2, 3; the newest one opens.
	// svelte-ignore state_referenced_locally
	let picked = $state(posts.length - 1);
	const id = $props.id();
	const fmt = (iso: string) =>
		new Date(iso).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', timeZone: 'America/Santiago' });

	function onkeydown(e: KeyboardEvent) {
		const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
		if (step) picked = (picked + step + posts.length) % posts.length;
		else if (e.key === 'Home') picked = 0;
		else if (e.key === 'End') picked = posts.length - 1;
		else return;
		e.preventDefault();
		document.getElementById(`${id}-tab-${picked}`)?.focus();
	}
</script>

<section aria-label="Últimos artículos" class="overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
	<div class="flex items-end gap-6 border-b border-zinc-200 px-6 pt-5 dark:border-zinc-800 sm:px-8">
		<div role="tablist" aria-label="Elige un artículo" tabindex="-1" class="flex gap-6" {onkeydown}>
			{#each posts as post, i (post.slug)}
				<button
					type="button"
					role="tab"
					id="{id}-tab-{i}"
					aria-selected={picked === i}
					aria-controls="{id}-panel-{i}"
					aria-label={post.part ? `Parte ${post.part}: ${post.title}` : post.title}
					tabindex={picked === i ? 0 : -1}
					onclick={() => (picked = i)}
					class="flex min-w-[44px] flex-col items-center gap-2 pb-2 transition-colors {picked === i
						? 'text-zinc-950 dark:text-white'
						: 'text-zinc-400 hover:text-zinc-600 dark:text-zinc-600 dark:hover:text-zinc-400'}"
				>
					{#if post.part}
						<HandNumber value={post.part} class="h-10" />
					{:else}
						<span class="flex h-10 items-end text-sm font-semibold">{fmt(post.publishedAt)}</span>
					{/if}
					<span class="marker w-10 {picked === i ? '' : 'invisible'}" aria-hidden="true"></span>
				</button>
			{/each}
		</div>
		{#if upcoming}
			<p class="ml-auto pb-4 text-right text-sm text-zinc-600 dark:text-zinc-400">
				{upcoming.part ? `La parte ${upcoming.part}` : 'La próxima'} sale el {fmt(upcoming.publishedAt)}
			</p>
		{/if}
	</div>

	<!-- Panels share one grid cell, so the box keeps the height of the longest and nothing jumps. -->
	<div class="grid">
		{#each posts as post, i (post.slug)}
			<article
				role="tabpanel"
				id="{id}-panel-{i}"
				aria-labelledby="{id}-tab-{i}"
				class="col-start-1 row-start-1 flex flex-col p-6 sm:p-8 {picked === i ? '' : 'invisible'}"
			>
				<p class="text-sm text-zinc-600 dark:text-zinc-400">
					{fmt(post.publishedAt)}{#if post.minutes}, {post.minutes} min de lectura{/if}
				</p>
				<h2 class="text-balance mt-2 text-2xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white">
					<a href="/blog/{post.slug}" class="underline-offset-4 hover:underline">{post.title}</a>
				</h2>
				<div class="reader-text mt-4 text-zinc-700 dark:text-zinc-300">{@html post.opening}</div>
				<a href="/blog/{post.slug}" class="link-quiet mt-auto self-start pt-5" aria-label="Sigue leyendo: {post.title}">Sigue leyendo</a>
			</article>
		{/each}
	</div>
</section>

<style>
	/* The text fades where the opening ends: there is more on the post's page. */
	.reader-text {
		max-height: 17rem;
		overflow: hidden;
		-webkit-mask-image: linear-gradient(#000 70%, transparent);
		mask-image: linear-gradient(#000 70%, transparent);
	}
	.reader-text :global(p) {
		margin: 0 0 0.9em;
		line-height: 1.65;
	}
	.reader-text :global(blockquote) {
		font-weight: 600;
	}
	.reader-text :global(code) {
		font-family: 'Fira Code', monospace;
		font-size: 0.9em;
	}
</style>
