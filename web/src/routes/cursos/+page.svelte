<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';
	import ProductCard from '$components/ProductCard.svelte';
	import WaitlistBlock from '$components/WaitlistBlock.svelte';
	import { PRODUCTS, PRODUCTS_LIVE } from '$lib/products';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title={PRODUCTS_LIVE ? 'Cursos y talleres' : 'Cursos'}
	keywords={['Cursos', 'Talleres', 'Agentes de IA', 'Claude Code', 'egghead.io', 'Escuela Frontend']}
	description="Kit, taller, curso y cohorte en español para trabajar con agentes de IA en código de producción. Más los cursos que publiqué en egghead.io y Escuela Frontend."
	canonical="https://matiashernandez.dev/cursos"
/>

<section class="max-w-3xl py-12 md:py-16">
	<h1 class="text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		{PRODUCTS_LIVE ? 'Cursos y talleres' : 'Cursos'}
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		{#if PRODUCTS_LIVE}
			Material en español para trabajar con agentes de IA como ingeniero: de un kit de plantillas a una cohorte de
			cuatro semanas.
		{:else}
			Estoy preparando material en español para trabajar con agentes de IA como ingeniero. Mientras, aquí están los
			cursos que ya publiqué.
		{/if}
	</p>
</section>

<section class="section">
	{#if PRODUCTS_LIVE}
		<div class="grid gap-6 sm:grid-cols-2">
			{#each PRODUCTS as product (product.slug)}
				<ProductCard {product} />
			{/each}
		</div>
	{:else}
		<div class="max-w-xl">
			<WaitlistBlock
				name="Próximamente: kit, taller y cohorte en español"
				expected="2027"
				tag="kit-waitlist"
				source="/cursos"
			/>
		</div>
	{/if}
</section>

<section class="section">
	<h2 class="section-title">Cursos publicados</h2>
	<p class="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
		Cursos sobre JavaScript, TypeScript y React en egghead.io y otras plataformas. Siguen disponibles en cada una.
	</p>
</section>

<section class="section">
	{#if data.courses.length}
		<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.courses as course}
				<a
					href={`${course.url}?af=4cexzz`}
					target="_blank"
					rel="noopener noreferrer"
					class="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/50 transition hover:border-zinc-300 hover:shadow-lg dark:hover:border-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-900/50"
				>
					<img
						src={course.image}
						alt=""
						loading="lazy"
						width="365"
						height="181"
						class="aspect-[2/1] w-full bg-zinc-100 object-cover dark:bg-zinc-900"
					/>
					<div class="flex flex-1 flex-col gap-2 p-6">
						<p class="eyebrow">
							{course.type?.[0] ?? 'Curso'}
						</p>
						<h2 class="text-lg font-bold leading-snug text-zinc-900 group-hover:underline dark:text-white">
							{course.title}
						</h2>
						{#if course.description}
							<p class="clamp-3 text-sm text-zinc-600 dark:text-zinc-400">{course.description}</p>
						{/if}
					</div>
				</a>
			{/each}
		</div>
	{:else}
		<p class="text-zinc-600 dark:text-zinc-400">No pudimos cargar los cursos ahora. Intenta de nuevo más tarde.</p>
	{/if}
</section>
