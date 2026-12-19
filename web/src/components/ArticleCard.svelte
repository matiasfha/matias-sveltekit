<script lang="ts">
	// Standard post card: theme badge, title, one-line summary, date, video icon.
	import { Video } from 'lucide-svelte';

	let {
		href,
		title,
		summary = '',
		date,
		badge = null,
		hasVideo = false,
		banner = null,
		lang = 'es',
		readingTime = null
	}: {
		href: string;
		title: string;
		summary?: string;
		date: string;
		badge?: string | null;
		hasVideo?: boolean;
		banner?: string | null;
		lang?: string;
		/** Stored as "5 min read"; shown as "5 min". */
		readingTime?: string | null;
	} = $props();

	const minutes = $derived(readingTime?.match(/\d+/)?.[0] ?? null);

	// Sanity banners are full-size PNGs (up to 4 MB); ask its CDN for a card-sized WebP.
	const bannerSrc = $derived(
		banner && banner.includes('cdn.sanity.io') && !banner.includes('?')
			? `${banner}?w=800&auto=format&q=75`
			: banner
	);

	const formatted = $derived.by(() => {
		const d = new Date(date);
		if (!date || Number.isNaN(d.getTime())) return '';
		try {
			return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-CL', {
				year: 'numeric',
				month: 'short',
				day: 'numeric'
			});
		} catch {
			return date;
		}
	});
</script>

<article
	class="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/50 transition hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
>
	{#if banner}
		<div class="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
			<!-- Decorative: the title below is the accessible name of the link. -->
			<img src={bannerSrc} alt="" width="800" height="450" loading="lazy" decoding="async" class="h-full w-full object-cover" />
		</div>
	{/if}
	<div class="flex flex-1 flex-col gap-3 p-5">
		{#if badge}
			<span class="badge self-start">{badge}</span>
		{/if}
		<h3 class="text-lg font-bold leading-snug text-zinc-900 dark:text-white">
			<a {href} class="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
				{title}
			</a>
		</h3>
		{#if summary}
			<p class="clamp-1 text-sm text-zinc-600 dark:text-zinc-400">{summary}</p>
		{/if}
		<div class="mt-auto flex items-center gap-3 pt-2 text-xs text-zinc-600 dark:text-zinc-400">
			{#if formatted}<time datetime={date}>{formatted}</time>{/if}
			{#if minutes}<span>{minutes} min</span>{/if}
			{#if hasVideo}
				<span class="inline-flex items-center gap-1">
					<Video class="h-3.5 w-3.5" aria-hidden="true" />
					{lang === 'en' ? 'Video' : 'Con video'}
				</span>
			{/if}
		</div>
	</div>
</article>
