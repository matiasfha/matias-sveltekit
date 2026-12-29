<script lang="ts">
	import type { PageData } from './$types.js';
	import AnalyticsPanel from '$components/admin/AnalyticsPanel.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Analítica | Backoffice</title>
</svelte:head>

<div class="space-y-8">
	<div>
		<h1 class="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Analítica</h1>
		<p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Datos de Umami, sin cookies. Se actualizan cada 5 minutos.</p>
	</div>
	<AnalyticsPanel analytics={data.analytics} umamiUrl={data.umamiUrl} />
</div>
