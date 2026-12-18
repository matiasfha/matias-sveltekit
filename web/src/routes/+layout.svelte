<script lang="ts">
	import '../app.css';
	import NavBar from '$components/NavBar.svelte';
	import Footer from '$components/Footer.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import { page } from '$app/state';

	// Pages that already have their own signup, or are private, skip the shared box.
	const hideNewsletter = $derived(
		!page.data.newsletterEnabled ||
			['/newsletter', '/escaner-ley-21719'].includes(page.url.pathname) ||
			page.url.pathname.startsWith('/admin')
	);

	let { children } = $props();
</script>

<div class="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
	<NavBar />

	<main class="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
		{@render children()}

		{#if !hideNewsletter && !page.error}
			<div class="mt-16">
				<NewsletterBox />
			</div>
		{/if}
	</main>

	<Footer />
</div>
