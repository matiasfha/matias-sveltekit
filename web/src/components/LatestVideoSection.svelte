<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import YouTubeEmbed from './YouTubeEmbed.svelte';

	let { video }: { video: { slug: string; title: string; youtubeUrl: string | null } } = $props();
</script>

<section class="section grid gap-8 md:grid-cols-12 md:items-center">
	<div class="space-y-4 md:col-span-5">
		<p class="eyebrow">Video de la semana</p>
		<h2 class="section-title">{video.title}</h2>
		<a href="/blog/{video.slug}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 hover:text-cyan-500 dark:text-cyan-400">
			Leer el artículo
			<ArrowRight class="h-4 w-4" />
		</a>
	</div>
	<div class="md:col-span-7">
		<YouTubeEmbed url={video.youtubeUrl ?? ''} title={video.title} />
	</div>
</section>
