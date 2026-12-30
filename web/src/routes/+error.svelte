<script lang="ts">
	import { page } from '$app/state';
	import Buddy from '$components/Buddy.svelte';
	import Seo from '$components/Seo.svelte';

	const notFound = $derived(page.status === 404);
</script>

<Seo
	title={notFound ? 'Página no encontrada' : 'Algo salió mal'}
	description="La página que buscabas no está disponible."
	canonical="https://matiashernandez.dev"
/>

<section class="mx-auto max-w-2xl py-24 text-center">
	<Buddy mood="duda" class="mx-auto h-28 w-auto text-zinc-900 dark:text-white" />
	<h1 class="mt-8 text-3xl md:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
		{notFound ? 'Esta página no existe' : 'Algo salió mal'}
	</h1>
	<p class="mt-4 text-zinc-600 dark:text-zinc-400">
		{notFound
			? 'Puede que el enlace esté roto o que el contenido se haya movido.'
			: 'Ya quedó registrado. Intenta de nuevo en un momento.'}
	</p>
	<div class="mt-8 flex items-center justify-center gap-6">
		<a href="/" class="btn-primary">Ir al inicio</a>
		<a href="/blog" class="link-quiet">Leer el blog</a>
	</div>
</section>
