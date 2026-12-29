<script lang="ts">
	import type { LayoutData } from './$types.js';
	import type { Snippet } from 'svelte';
	import {
		FileText,
		PlusCircle,
		Download,
		ExternalLink,
		LogOut,
		LayoutDashboard,
		ChartColumn,
		ShieldCheck
	} from 'lucide-svelte';

	import { page } from '$app/state';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	const sections = [
		{ href: '/admin', label: 'Resumen', icon: LayoutDashboard },
		{ href: '/admin/articulos', label: 'Artículos', icon: FileText },
		{ href: '/admin/analitica', label: 'Analítica', icon: ChartColumn },
		{ href: '/admin/new', label: 'Nuevo artículo', icon: PlusCircle }
	];
	const isActive = (href: string) =>
		href === '/admin'
			? page.url.pathname === '/admin'
			: href === '/admin/articulos'
				? page.url.pathname.startsWith('/admin/articulos') || page.url.pathname.startsWith('/admin/edit')
				: page.url.pathname.startsWith(href);
</script>

<div class="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
	<!-- Admin Top Navigation Bar -->
	<header
		class="sticky top-0 z-40 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800"
	>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
			<!-- Brand / Title -->
			<div class="flex items-center gap-6">
				<a href="/admin" class="flex items-center gap-2.5 font-black text-lg tracking-tight">
					<div
						class="w-8 h-8 rounded-xl bg-cyan-400 text-zinc-950 flex items-center justify-center shadow-md font-mono text-sm font-bold"
					>
						M
					</div>
					<span class="hidden whitespace-nowrap 2xl:inline">Matías Hernández</span>
					<span
						class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20"
					>
						Backoffice
					</span>
				</a>

				<!-- Nav Links -->
				<nav class="flex items-center gap-1 overflow-x-auto text-sm font-semibold" aria-label="Backoffice">
					{#each sections as item}
						<a
							href={item.href}
							aria-current={isActive(item.href) ? 'page' : undefined}
							class="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 transition {isActive(item.href)
								? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
								: 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'}"
						>
							<item.icon class="h-4 w-4 text-cyan-500" />
							<span class="hidden md:inline">{item.label}</span>
						</a>
					{/each}
				</nav>
			</div>

			<!-- Right Actions -->
			<div class="flex items-center gap-3">
				<a
					href="/blog"
					target="_blank"
					class="hidden lg:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 transition"
				>
					<span>View Live Site</span>
					<ExternalLink class="w-3.5 h-3.5" />
				</a>

				{#if data.user}
					<div class="flex items-center gap-3 pl-2 border-l border-zinc-200 dark:border-zinc-800">
						<div class="hidden sm:block text-right">
							<div class="text-xs font-bold text-zinc-900 dark:text-white truncate max-w-[140px]">
								{data.user.name || data.user.email}
							</div>
							<div class="text-[10px] text-zinc-500 dark:text-zinc-400">Admin</div>
						</div>
						<form method="POST" action="/admin/logout">
							<button
								type="submit"
								class="p-2 rounded-xl text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition"
								title="Sign out"
							>
								<LogOut class="w-4 h-4" />
							</button>
						</form>
					</div>
				{/if}
			</div>
		</div>
	</header>

	<!-- Main Admin Content -->
	<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
		{@render children()}
	</main>
</div>
