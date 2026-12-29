<script lang="ts">
	import type { PageData } from './$types.js';
	import WeeklyNumbers from '$components/admin/WeeklyNumbers.svelte';
	import AnalyticsPanel from '$components/admin/AnalyticsPanel.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Resumen | Backoffice</title>
</svelte:head>

<div class="space-y-10">
	<div>
		<h1 class="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Resumen</h1>
		<p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Los números de la semana y el tráfico del sitio.</p>
	</div>
	<WeeklyNumbers numbers={data.numbers} />
	<AnalyticsPanel analytics={data.analytics} umamiUrl={data.umamiUrl} view="summary" />
</div>
