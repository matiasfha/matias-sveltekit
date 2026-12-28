<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import PriceBlock from '$components/PriceBlock.svelte';
	import WaitlistBlock from '$components/WaitlistBlock.svelte';
	import { track } from '#lib/analytics.ts';

	let { data } = $props();
	const p = $derived(data.product);
	const open = $derived(!!p.checkoutUrl);
</script>

<Seo
	title={p.name}
	description={p.outcome}
	canonical="https://matiashernandez.dev/cursos/{p.slug}"
/>

<section class="grid gap-10 py-12 md:grid-cols-12 md:items-center md:py-16">
	<div class="space-y-5 md:col-span-7">
		<p class="eyebrow">{p.format}</p>
		<h1 class="text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white md:text-5xl">
			{p.name}
		</h1>
		<p class="text-lg text-zinc-600 dark:text-zinc-300">{p.outcome}</p>
		{#if open}
			<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
				<a href={p.checkoutUrl} class="btn-primary" onclick={() => track('Checkout', { product: p.slug })}>
					Comprar · USD {p.priceUsd}
				</a>
				<a href="#precio" class="link-quiet">Ver precios</a>
			</div>
		{/if}
	</div>
	{#if !open}
		<div class="md:col-span-5">
			<WaitlistBlock name={p.name} expected={p.expected} tag={p.waitlistTag} source="/cursos/{p.slug}" />
		</div>
	{/if}
</section>

<section class="section grid gap-10 md:grid-cols-2">
	<div>
		<h2 class="section-title">Lo que podrás hacer</h2>
		<ul class="mt-6 space-y-3">
			{#each p.youWill as item}
				<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
					<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>{item}
				</li>
			{/each}
		</ul>
	</div>
	<div>
		<h2 class="section-title">Qué incluye</h2>
		<ul class="mt-6 space-y-3">
			{#each p.includes as item}
				<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
					<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>{item}
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="section grid gap-10 md:grid-cols-2">
	<div>
		<h2 class="text-lg font-bold text-zinc-900 dark:text-white">Es para ti si…</h2>
		<ul class="mt-4 space-y-3">
			{#each p.forWho as item}
				<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
					<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>{item}
				</li>
			{/each}
		</ul>
	</div>
	<div>
		<h2 class="text-lg font-bold text-zinc-900 dark:text-white">No es para ti si…</h2>
		<ul class="mt-4 space-y-3">
			{#each p.notForWho as item}
				<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
					<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" aria-hidden="true"></span>{item}
				</li>
			{/each}
		</ul>
	</div>
</section>

<section id="precio" class="section">
	<h2 class="section-title">Precio</h2>
	<div class="mt-8"><PriceBlock product={p} /></div>
	{#if !open}
		<p class="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Abre en {p.expected}. Mientras, únete a la lista de espera.</p>
	{/if}
</section>

<section class="section max-w-3xl">
	<h2 class="section-title">Preguntas frecuentes</h2>
	<dl class="mt-8 space-y-6">
		{#each p.faq as item}
			<div>
				<dt class="font-bold text-zinc-900 dark:text-white">{item.q}</dt>
				<dd class="mt-1 text-zinc-600 dark:text-zinc-400">{item.a}</dd>
			</div>
		{/each}
	</dl>
</section>
