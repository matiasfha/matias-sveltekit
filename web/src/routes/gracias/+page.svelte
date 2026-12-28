<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import ProductCard from '$components/ProductCard.svelte';
	import { page } from '$app/state';
	import { PRODUCTS, productBySlug } from '#lib/products.ts';

	// The checkout's success URL can pass ?producto=<slug> so we can suggest the next step.
	const bought = $derived(productBySlug(page.url.searchParams.get('producto') ?? ''));
	const next = $derived(
		bought ? PRODUCTS[PRODUCTS.findIndex((p) => p.slug === bought.slug) + 1] ?? null : null
	);
</script>

<Seo title="Gracias" description="Gracias por tu compra." canonical="https://matiashernandez.dev/gracias" />
<svelte:head><meta name="robots" content="noindex" /></svelte:head>

<section class="max-w-3xl py-12 md:py-16">
	<h1 class="text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">¡Gracias!</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		{#if bought}Tu compra de <strong>{bought.name}</strong> está lista.{:else}Tu compra está lista.{/if}
		Te llega un correo con el acceso en unos minutos. Si no aparece, revisa spam o escríbeme.
	</p>
</section>

{#if page.data.newsletterEnabled}
	<section class="section"><NewsletterBox tag="newsletter" /></section>
{/if}

{#if next}
	<section class="section max-w-xl">
		<h2 class="section-title">Lo que sigue</h2>
		<div class="mt-6"><ProductCard product={next} /></div>
	</section>
{/if}
