<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import ProductCard from './ProductCard.svelte';
	import { currentProduct } from '#lib/products.ts';

	const product = currentProduct();
</script>

<section class="section grid gap-8 md:grid-cols-12 md:items-center">
	<div class="space-y-3 md:col-span-6">
		<p class="eyebrow">Cursos y talleres</p>
		<h2 class="section-title">Empieza con el kit</h2>
		<p class="text-zinc-600 dark:text-zinc-400">
			Plantillas que uso todos los días para trabajar con agentes. Después vienen el taller, el curso y la cohorte.
		</p>
		<a href="/cursos" class="link-quiet">Ver todo <ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
	</div>
	<div class="md:col-span-6"><ProductCard {product} /></div>
</section>
