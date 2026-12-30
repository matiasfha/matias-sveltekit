<script lang="ts">
	import ThemeToggle from './ThemeToggle.svelte';
	import { Menu, X } from 'lucide-svelte';
	import { page } from '$app/state';
	import { PRODUCTS_LIVE } from '#lib/products.ts';

	let mobileOpen = $state(false);

	// Developer-first: the highlighted button is the newsletter; consulting is a plain link.
	const links = [
		{ label: 'Blog', href: '/blog' },
		{ label: PRODUCTS_LIVE ? 'Cursos y talleres' : 'Cursos', href: '/cursos' },
		// Back to the scanner when it launches (March 2027, #49); it stays in the footer meanwhile.
		{ label: 'Skills', href: '/skills' },
		{ label: 'Trabaja conmigo', href: '/trabaja-conmigo' },
		{ label: 'Sobre mí', href: '/sobre-mi' }
	];
</script>

<header class="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200/60 dark:border-zinc-800/40 transition-colors">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
		<!-- Brand -->
		<a href="/" class="flex items-center gap-3 group rounded-lg p-1">
			<img
				src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_80/https://matiashernandez.dev/logo.png"
				alt=""
				width="36"
				height="36"
				class="w-9 h-9 rounded-full ring-1 ring-zinc-200 dark:ring-zinc-800"
			/>
			<span class="font-bold text-lg text-zinc-900 dark:text-zinc-100 tracking-tight">
				Matías Hernández
			</span>
		</a>

		<!-- Desktop Nav -->
		<nav aria-label="Principal" class="hidden md:flex items-center gap-1 sm:gap-2">
			{#each links as link}
				<a
					href={link.href}
					aria-current={page.url.pathname.startsWith(link.href) ? 'page' : undefined}
					class="px-3.5 py-1.5 text-sm font-medium rounded-lg {page.url.pathname.startsWith(link.href) ? 'text-zinc-950 dark:text-white' : 'text-zinc-600 dark:text-zinc-300'} hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900/80 transition-colors"
				>
					{link.label}
				</a>
			{/each}

			{#if page.data.newsletterEnabled}
			<a href="/newsletter" class="ml-2 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
				Suscríbete
			</a>
			{/if}

			<div class="ml-2 pl-2 border-l border-zinc-200 dark:border-zinc-800/60 flex items-center">
				<ThemeToggle />
			</div>
		</nav>

		<!-- Mobile Menu Button & Toggle -->
		<div class="flex items-center gap-2 md:hidden">
			<ThemeToggle />
			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen} aria-controls="menu-movil"
				class="p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
			>
				{#if mobileOpen}
					<X class="w-6 h-6" />
				{:else}
					<Menu class="w-6 h-6" />
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Dropdown -->
	{#if mobileOpen}
		<nav id="menu-movil" aria-label="Principal" class="md:hidden border-b border-zinc-200/60 dark:border-zinc-800/60 bg-white/95 dark:bg-zinc-950/95 px-4 pt-2 pb-6 space-y-1">
			{#each links as link}
				<a
					href={link.href}
					onclick={() => (mobileOpen = false)}
					class="block px-3 py-2 text-base font-medium rounded-md text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-white transition"
				>
					{link.label}
				</a>
			{/each}
			{#if page.data.newsletterEnabled}
			<a
				href="/newsletter"
				onclick={() => (mobileOpen = false)}
				class="mt-2 block rounded-md bg-zinc-900 px-3 py-2 text-base font-semibold text-white dark:bg-white dark:text-zinc-950"
			>
				Suscríbete
			</a>
			{/if}
		</nav>
	{/if}
</header>
