<script lang="ts">
	import type { WeeklyNumbers } from '#lib/server/metrics.ts';

	let { numbers }: { numbers: Promise<WeeklyNumbers> } = $props();

	const card =
		'p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-1';
	const label = 'text-xs font-semibold text-zinc-400 uppercase tracking-wider';
	const value = 'text-3xl font-black text-zinc-900 dark:text-white';
</script>

<section class="space-y-3" aria-labelledby="weekly-numbers">
	<h2 id="weekly-numbers" class="text-sm font-bold text-zinc-500 dark:text-zinc-400">Números de la semana</h2>
	{#await numbers}
		<p class="text-sm text-zinc-400">Cargando…</p>
	{:then n}
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
			<div class={card}>
				<div class={label}>Suscriptores</div>
				<div class={value}>{n.subscribers?.total ?? '—'}</div>
				{#if n.subscribers}<div class="text-sm text-emerald-600 dark:text-emerald-400">+{n.subscribers.last7} en 7 días</div>{/if}
			</div>
			{#each n.stars as repo}
				<div class={card}>
					<div class={label}>Estrellas · {repo.repo.split('/')[1]}</div>
					<div class={value}>{repo.stars}</div>
				</div>
			{/each}
			<div class={card}>
				<div class={label}>Reservas (Cal.com)</div>
				{#if n.bookings}
					<div class={value}>{n.bookings.last7}</div>
					<div class="text-sm text-zinc-500">7 días · {n.bookings.last30} en 30</div>
				{:else}
					<div class={value}>—</div>
					<div class="text-sm text-zinc-500">Falta CAL_API_KEY</div>
				{/if}
			</div>
		</div>
		{#if n.subscribers?.byTag.length}
			<div class="flex flex-wrap gap-2 text-sm">
				{#each n.subscribers.byTag as t}
					<span class="rounded-full border border-zinc-200 px-3 py-1 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
						{t.tag} <strong class="text-zinc-900 dark:text-white">{t.count}</strong>
					</span>
				{/each}
			</div>
		{/if}
	{:catch}
		<p class="text-sm text-red-600">No se pudieron cargar los números.</p>
	{/await}
</section>
