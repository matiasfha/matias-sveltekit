<script lang="ts">
	import { jsonLdScript } from '#lib/seo.ts';
	let { data }: { data: Record<string, unknown> } = $props();
</script>

<svelte:head>
	{@html jsonLdScript(data)}
</svelte:head>
