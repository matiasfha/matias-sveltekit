<script lang="ts">
	import type { SiteAnalytics } from '#lib/server/analytics.ts';
	import { ExternalLink } from 'lucide-svelte';

	let {
		analytics,
		umamiUrl,
		view = 'full'
	}: { analytics: Promise<SiteAnalytics>; umamiUrl: string; view?: 'summary' | 'full' } = $props();

	const tabs = [
		{ id: 'contenido', label: 'Contenido' },
		{ id: 'adquisicion', label: 'Adquisición' },
		{ id: 'conversion', label: 'Conversión' },
		{ id: 'tecnologia', label: 'Tecnología' }
	] as const;
	let tab = $state<(typeof tabs)[number]['id']>('contenido');

	const card =
		'p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm';
	const label = 'text-xs font-semibold text-zinc-400 uppercase tracking-wider';
	const nf = new Intl.NumberFormat('es-CL');
	const countryName = new Intl.DisplayNames(['es'], { type: 'region' });

	function delta(now: number, before: number | undefined) {
		if (!before) return null;
		return Math.round(((now - before) / before) * 100);
	}
	function duration(seconds: number) {
		const s = Math.round(seconds);
		return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`;
	}
	function country(code: string) {
		try {
			return countryName.of(code) ?? code;
		} catch {
			return code;
		}
	}
	type Data = NonNullable<SiteAnalytics>;
	function kpis(a: Data) {
		const s = a.summary;
		const p = s.previous;
		return [
				{ name: 'Visitantes', value: s.visitors, before: p?.visitors, text: nf.format(s.visitors) },
				{ name: 'Visitas', value: s.visits, before: p?.visits, text: nf.format(s.visits) },
				{ name: 'Páginas vistas', value: s.pageviews, before: p?.pageviews, text: nf.format(s.pageviews) },
				{
					name: 'Rebote',
					value: s.visits ? s.bounces / s.visits : 0,
					before: p?.visits ? p.bounces / p.visits : undefined,
					text: s.visits ? `${Math.round((s.bounces / s.visits) * 100)} %` : '—',
					lowerIsBetter: true
				},
				{
					name: 'Tiempo por visita',
					value: s.visits ? s.totaltime / s.visits : 0,
					before: p?.visits ? p.totaltime / p.visits : undefined,
					text: s.visits ? duration(s.totaltime / s.visits) : '—'
				}
			];
	}
	function lists(a: Data) {
		if (view === 'summary')
			return [
				{ title: 'Páginas más vistas', rows: a.pages.slice(0, 5) },
				{ title: 'Referentes', rows: a.referrers.slice(0, 5) }
			];
		const groups = {
			contenido: [
				{ title: 'Páginas', rows: a.pages },
				{ title: 'Páginas de entrada', rows: a.entries }
			],
			adquisicion: [
				{ title: 'Referentes', rows: a.referrers },
				{ title: 'Países', rows: a.countries.map((r) => ({ x: country(r.x), y: r.y })) }
			],
			conversion: [
				{ title: 'Eventos', rows: a.events },
				{ title: 'Suscripciones por tag', rows: a.signupTags }
			],
			tecnologia: [
				{ title: 'Dispositivos', rows: a.devices },
				{ title: 'Navegadores', rows: a.browsers }
			]
		};
		return groups[tab];
	}
	const peak = (rows: { y: number }[]) => Math.max(1, ...rows.map((r) => r.y));
</script>

<section class="space-y-4" aria-labelledby="analytics-title">
	<div class="flex items-center justify-between gap-4">
		<h2 id="analytics-title" class="text-sm font-bold text-zinc-500 dark:text-zinc-400">
			{view === 'summary' ? 'Tráfico · últimos 30 días' : 'Últimos 30 días'}
		</h2>
		<a
			href={umamiUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
		>
			Abrir Umami <ExternalLink size={14} />
		</a>
	</div>

	{#await analytics}
		<p class="text-sm text-zinc-400">Cargando analítica…</p>
	{:then a}
		{#if !a}
			<p class="text-sm text-zinc-500">
				No se pudo leer Umami (faltan UMAMI_STATS_USERNAME y UMAMI_STATS_PASSWORD, o la API falló).
			</p>
		{:else}
			<div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
				<div class={card}>
					<div class={label}>Ahora</div>
					<div class="mt-1 text-3xl font-black text-zinc-900 dark:text-white">{a.active ?? '—'}</div>
					<div class="text-sm text-zinc-500">en el sitio</div>
				</div>
				{#each kpis(a) as k}
					<div class={card}>
						<div class={label}>{k.name}</div>
						<div class="mt-1 text-3xl font-black text-zinc-900 dark:text-white">{k.text}</div>
						{#if delta(k.value, k.before) != null}
							<div
								class="text-sm {(k.lowerIsBetter ? delta(k.value, k.before)! <= 0 : delta(k.value, k.before)! >= 0)
									? 'text-emerald-600 dark:text-emerald-400'
									: 'text-red-600 dark:text-red-400'}"
							>
								{delta(k.value, k.before)! > 0 ? '+' : ''}{delta(k.value, k.before)} % vs. 30 días antes
							</div>
						{/if}
					</div>
				{/each}
			</div>

			{#if a.daily.length}
				<div class={card}>
					<div class="flex items-baseline justify-between">
						<div class={label}>Por día</div>
						<div class="text-xs text-zinc-400">
							<span class="mr-3"><span class="inline-block h-2 w-2 rounded-full bg-cyan-500"></span> páginas vistas</span>
							<span><span class="inline-block h-2 w-2 rounded-full bg-zinc-800 dark:bg-zinc-200"></span> visitantes</span>
						</div>
					</div>
					<div class="mt-4 flex h-40 items-end gap-1" role="img" aria-label="Páginas vistas y visitantes por día">
						{#each a.daily as d}
							<div class="group relative flex h-full flex-1 items-end" title="{d.date}: {d.pageviews} páginas vistas, {d.visitors} visitantes">
								<div class="w-full rounded-t bg-cyan-500/80" style="height: {(d.pageviews / peak(a.daily.map((x) => ({ y: x.pageviews })))) * 100}%"></div>
								<div
									class="absolute bottom-0 left-1/4 w-1/2 rounded-t bg-zinc-800 dark:bg-zinc-200"
									style="height: {(d.visitors / peak(a.daily.map((x) => ({ y: x.pageviews })))) * 100}%"
								></div>
							</div>
						{/each}
					</div>
					<div class="mt-2 flex justify-between text-xs text-zinc-400">
						<span>{a.daily[0].date}</span>
						<span>{a.daily[a.daily.length - 1].date}</span>
					</div>
				</div>
			{/if}

			{#if view === 'full'}
				<div class="flex flex-wrap gap-1 rounded-2xl border border-zinc-200 bg-white p-1 text-sm font-semibold dark:border-zinc-800 dark:bg-zinc-900 w-fit" role="tablist" aria-label="Secciones de analítica">
					{#each tabs as t}
						<button
							type="button"
							role="tab"
							aria-selected={tab === t.id}
							onclick={() => (tab = t.id)}
							class="rounded-xl px-4 py-2 transition {tab === t.id
								? 'bg-cyan-400 text-zinc-950'
								: 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'}"
						>
							{t.label}
						</button>
					{/each}
				</div>
			{/if}
			<div class="grid gap-4 md:grid-cols-2" role={view === 'full' ? 'tabpanel' : undefined}>
				{#each lists(a) as list}
					<div class={card}>
						<div class={label}>{list.title}</div>
						{#if list.rows.length}
							<ul class="mt-3 space-y-1.5 text-sm">
								{#each list.rows as row}
									<li class="relative flex justify-between gap-3 overflow-hidden rounded px-2 py-1">
										<span class="absolute inset-y-0 left-0 bg-cyan-500/10" style="width: {(row.y / peak(list.rows)) * 100}%"></span>
										<span class="relative truncate text-zinc-700 dark:text-zinc-300" title={row.x}>{row.x}</span>
										<span class="relative font-semibold tabular-nums text-zinc-900 dark:text-white">{nf.format(row.y)}</span>
									</li>
								{/each}
							</ul>
						{:else}
							<p class="mt-3 text-sm text-zinc-400">Sin datos todavía.</p>
						{/if}
					</div>
				{/each}
			</div>
			{#if view === 'summary'}
				<a href="/admin/analitica" class="inline-block text-sm font-semibold text-cyan-700 hover:underline dark:text-cyan-400">
					Ver analítica completa →
				</a>
			{/if}
		{/if}
	{/await}
</section>
