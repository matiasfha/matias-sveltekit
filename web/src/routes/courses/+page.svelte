<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Cursos publicados"
	keywords={['Cursos', 'JavaScript', 'TypeScript', 'React', 'egghead.io', 'Escuela Frontend']}
	description="Cursos que he publicado en egghead.io, Escuela Frontend y por correo sobre JavaScript, TypeScript y React."
	canonical="https://matiashernandez.dev/courses"
/>

<section class="max-w-3xl py-12 md:py-16">
	<p class="eyebrow">Cursos publicados</p>
	<h1 class="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		Enseñar es parte de cómo trabajo.
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		Estos son cursos que he publicado sobre JavaScript, TypeScript y React en egghead.io y otras plataformas.
		Siguen disponibles en cada plataforma.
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
					class="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/50 transition hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5 dark:border-zinc-800/80 dark:bg-zinc-900/50"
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
						<p class="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
							{course.type?.[0] ?? 'Curso'}
						</p>
						<h2 class="text-lg font-bold leading-snug text-zinc-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-400">
							{course.title}
						</h2>
						{#if course.description}
							<p class="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">{course.description}</p>
						{/if}
					</div>
				</a>
			{/each}
		</div>
	{:else}
		<p class="text-zinc-600 dark:text-zinc-400">No pudimos cargar los cursos ahora. Intenta de nuevo más tarde.</p>
	{/if}
</section>
