<script lang="ts">
	import type { Product } from '#lib/products.ts';
	let { product }: { product: Product } = $props();
	const open = $derived(!!product.checkoutUrl);
</script>

<a href="/cursos/{product.slug}" class="card group flex flex-col gap-3 transition hover:border-zinc-300 dark:hover:border-zinc-700">
	<p class="eyebrow">{open ? product.format : `Lista de espera · ${product.expected}`}</p>
	<h3 class="text-xl font-bold text-zinc-900 group-hover:underline dark:text-white">{product.name}</h3>
	<p class="flex-1 text-zinc-600 dark:text-zinc-400">{product.outcome}</p>
	<p class="flex items-baseline justify-between pt-2">
		<span class="text-lg font-extrabold text-zinc-900 dark:text-white">USD {product.priceUsd}</span>
		<span class="text-sm font-semibold text-cyan-700 dark:text-cyan-400">{open ? 'Comprar' : 'Avísame'} →</span>
	</p>
</a>
