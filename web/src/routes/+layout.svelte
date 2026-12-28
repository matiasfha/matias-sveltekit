<script lang="ts">
	import '../app.css';
	import NavBar from '$components/NavBar.svelte';
	import Footer from '$components/Footer.svelte';
	import { trackLinkClick } from '#lib/analytics.ts';

	let { children } = $props();
</script>

<svelte:document onclick={trackLinkClick} />

<div class="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
	<NavBar />

	<main class="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
		{@render children()}
	</main>

	<Footer />
</div>
