<script lang="ts">
	import { youtubeId } from '$lib/youtube';

	let { url, title = 'Video', vertical = false }: { url: string; title?: string; vertical?: boolean } = $props();
	const id = $derived(youtubeId(url));
</script>

{#if id}
	<div class="{vertical ? 'aspect-[9/16] max-w-xs' : 'aspect-video'} w-full overflow-hidden rounded-2xl border border-zinc-200 bg-black dark:border-zinc-800">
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
