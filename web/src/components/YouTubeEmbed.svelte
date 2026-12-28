<script lang="ts">
	import { youtubeId } from '#lib/youtube.ts';

	let { url, title = 'Video', vertical = false }: { url: string; title?: string; vertical?: boolean } = $props();
	const id = $derived(youtubeId(url));
	// A /shorts/ link is 9:16: render it narrow and centred instead of a strip between black bars.
	const tall = $derived(vertical || /\/shorts\//.test(url));
</script>

{#if id}
	<div
		class="{tall
			? 'mx-auto aspect-[9/16] max-w-[360px]'
			: 'aspect-video'} w-full overflow-hidden rounded-2xl border border-zinc-200 bg-black dark:border-zinc-800"
	>
		<iframe
			src="https://www.youtube-nocookie.com/embed/{id}"
			{title}
			class="h-full w-full"
			loading="lazy"
			allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
			allowfullscreen
		></iframe>
	</div>
{/if}
