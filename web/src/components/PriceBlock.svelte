<script lang="ts">
	import type { Product } from '#lib/products.ts';
	import { CONTACT_EMAIL } from '#lib/site.ts';
	import { track } from '#lib/analytics.ts';

	let { product }: { product: Product } = $props();
	const teamMail = $derived(
		`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${product.name} para mi equipo`)}`
	);
</script>

<div class="grid gap-6 {product.teamOption ? 'md:grid-cols-2' : ''}">
	<div class="card flex flex-col gap-3">
		<p class="eyebrow">Individual</p>
		<p class="text-4xl font-black text-zinc-900 dark:text-white">USD {product.priceUsd}</p>
		<p class="flex-1 text-sm text-zinc-600 dark:text-zinc-400">{product.format}. Pago único.</p>
		{#if product.checkoutUrl}
			<a
				href={product.checkoutUrl}
				class="btn-primary"
				onclick={() => track('Checkout', { product: product.slug })}
			>
				Comprar
			</a>
		{/if}
	</div>
	{#if product.teamOption}
		<div class="card flex flex-col gap-3">
			<p class="eyebrow">Para tu equipo</p>
			<p class="text-2xl font-black text-zinc-900 dark:text-white">Más de 5 personas</p>
			<p class="flex-1 text-sm text-zinc-600 dark:text-zinc-400">
				Licencias para tu equipo y, si quieres, una sesión sobre su propio código.
			</p>
			<a href={teamMail} class="btn-secondary">Escríbeme</a>
			<a href="/trabaja-conmigo" class="link-quiet text-sm">Ver trabajo con equipos</a>
		</div>
	{/if}
</div>
