<script lang="ts">
	// Matías's own handwriting (static/hand), the same brush strokes as in the Shorts.
	// Decorative: the number must also be in the text next to it. Color: currentColor. Size: height class.
	const WIDTH: Record<string, number> = {
		'0': 1.116, '1': 0.35, '2': 1, '3': 0.831, '4': 0.675, '5': 0.953, '6': 0.597, '7': 0.716, '8': 0.931, '9': 0.716
	};
	let { value, class: className = '' }: { value: number; class?: string } = $props();
	const digits = $derived([...String(value)].filter((d) => d in WIDTH));
</script>

<span class="inline-flex items-stretch gap-[0.06em] {className}" aria-hidden="true">
	{#each digits as d}
		<span class="hand h-full" style="--hand:url('/hand/{d}.webp');aspect-ratio:{WIDTH[d]}"></span>
	{/each}
</span>
