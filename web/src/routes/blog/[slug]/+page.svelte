<script lang="ts">
	import type { PageData } from './$types.js';
	import {
		Calendar,
		Clock,
		Globe,
		Share2,
		ArrowLeft,
		Check,
		BookOpen,
		MessageSquare,
		ExternalLink
	} from 'lucide-svelte';

	import YouTubeEmbed from '$components/YouTubeEmbed.svelte';

	let { data } = $props<{ data: PageData }>();

	let copied = $state(false);

	function formatDate(iso: string) {
		try {
			return new Date(iso).toLocaleDateString(data.article.lang === 'es' ? 'es-CL' : 'en-US', {
				year: 'numeric',
				month: 'long',
				day: 'numeric'
			});
		} catch {
			return iso;
		}
	}

	async function copyUrl() {
		try {
			await navigator.clipboard.writeText(window.location.href);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			// fallback
		}
	}

	let twitterShareUrl = $derived.by(() => {
		const text = encodeURIComponent(`"${data.article.title}" by @matiasfha`);
		const url = encodeURIComponent(
			typeof window !== 'undefined' ? window.location.href : `https://matiashernandez.dev/blog/${data.article.slug}`
		);
		return `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
	});

	let linkedinShareUrl = $derived.by(() => {
		const url = encodeURIComponent(
			typeof window !== 'undefined' ? window.location.href : `https://matiashernandez.dev/blog/${data.article.slug}`
		);
		return `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
	});
</script>

<svelte:head>
	<title>{data.article.title} | Matías Hernández</title>
	<meta name="description" content={data.article.description || data.article.title} />
	<meta property="og:title" content={data.article.title} />
	<meta property="og:description" content={data.article.description || data.article.title} />
	{#if data.article.banner}
		<meta property="og:image" content={data.article.banner} />
	{/if}
	<meta property="og:type" content="article" />
	<link rel="canonical" href={`https://matiashernandez.dev/blog/${data.article.slug}`} />
</svelte:head>

<div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
	<!-- Navigation & Breadcrumbs -->
	<nav class="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-8">
		<a
			href="/blog"
			class="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
		>
			<ArrowLeft class="w-4 h-4" />
			<span>{data.article.lang === 'es' ? 'Volver al Blog' : 'Back to Blog'}</span>
		</a>
		<span>/</span>
		<span class="truncate max-w-xs md:max-w-md text-zinc-700 dark:text-zinc-300 font-medium">
			{data.article.title}
		</span>
	</nav>

	<!-- Bilingual Translation Notice Banner -->
	{#if data.translation}
		<aside
			class="mb-8 p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-sky-500/10 to-blue-500/10 border border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
		>
			<div class="flex items-center gap-3">
				<div class="p-2 rounded-xl bg-cyan-500/20 text-cyan-600 dark:text-cyan-400">
					<Globe class="w-5 h-5" />
				</div>
				<p class="text-sm text-zinc-800 dark:text-zinc-200">
					{#if data.article.lang === 'es'}
						Este artículo también está disponible en <strong>Inglés</strong>:
					{:else}
						This article is also available in <strong>Spanish</strong>:
					{/if}
					<span class="font-medium text-cyan-600 dark:text-cyan-400 ml-1">
						"{data.translation.title}"
					</span>
				</p>
			</div>
			<a
				href={`/blog/${data.translation.slug}`}
				class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-zinc-950 transition shadow-sm whitespace-nowrap"
			>
				<span>{data.article.lang === 'es' ? 'Read in English' : 'Leer en Español'}</span>
				<ExternalLink class="w-3.5 h-3.5" />
			</a>
		</aside>
	{/if}

	<!-- Article Header -->
	<header class="space-y-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
		<div class="flex flex-wrap items-center gap-2">
			<!-- Language Badge -->
			<span
				class="px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20"
			>
				{data.article.lang === 'es' ? '🇪🇸 Español' : '🇬🇧 English'}
			</span>

			{#each data.article.tags as tag}
				<span
					class="px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60"
				>
					#{tag}
				</span>
			{/each}
		</div>

		<h1
			class="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.15]"
		>
			{data.article.title}
		</h1>

		{#if data.article.description}
			<p class="text-lg md:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
				{data.article.description}
			</p>
		{/if}

		<!-- Author & Meta bar -->
		<div
			class="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400"
		>
			<div class="flex items-center gap-3">
				<img
					src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_fit/https://matiashernandez.dev/me-optimized.png"
					alt="Matías Hernández"
					class="w-11 h-11 rounded-full ring-2 ring-cyan-500/30 object-cover"
				/>
				<div>
					<div class="font-bold text-zinc-900 dark:text-white">Matías Hernández</div>
					<div class="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
						<span class="inline-flex items-center gap-1">
							<Calendar class="w-3.5 h-3.5" />
							{formatDate(data.article.publishedAt)}
						</span>
						{#if data.article.readingTime}
							<span>•</span>
							<span class="inline-flex items-center gap-1">
								<Clock class="w-3.5 h-3.5" />
								{data.article.readingTime}
							</span>
						{/if}
					</div>
				</div>
			</div>

			<!-- Share Buttons -->
			<div class="flex items-center gap-2">
				<button
					onclick={copyUrl}
					class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 transition"
					title="Copy link"
				>
					{#if copied}
						<Check class="w-3.5 h-3.5 text-emerald-500" />
						<span class="text-emerald-500">Copied!</span>
					{:else}
						<Share2 class="w-3.5 h-3.5" />
						<span>Copy</span>
					{/if}
				</button>

				<a
					href={twitterShareUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] text-zinc-600 dark:text-zinc-300 transition"
					aria-label="Share on X / Twitter"
				>
					<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
						<path
							d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
						/>
					</svg>
				</a>

				<a
					href={linkedinShareUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-[#0077b5]/10 hover:text-[#0077b5] text-zinc-600 dark:text-zinc-300 transition"
					aria-label="Share on LinkedIn"
				>
					<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
						<path
							d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.222 0h.003z"
						/>
					</svg>
				</a>
			</div>
		</div>

		<!-- Featured Banner Image -->
		{#if data.article.banner}
			<div
				class="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-900 mt-6"
			>
				<img
					src={data.article.banner}
					alt={data.article.title}
					class="w-full h-full object-cover"
				/>
			</div>
		{/if}
	</header>

	<!-- Main Content Area with Sticky TOC Sidebar -->
	<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
		<!-- Article Content Column -->
		<div class="lg:col-span-8 min-w-0">
			{#if data.article.youtubeUrl}
				<div class="mb-10">
					<YouTubeEmbed url={data.article.youtubeUrl} title={data.article.title} />
				</div>
			{/if}

			<!-- Body Rendered HTML with Prose Styling -->
			<article
				class="prose prose-zinc dark:prose-invert prose-lg max-w-none
				prose-headings:font-black prose-headings:tracking-tight prose-headings:text-zinc-900 dark:prose-headings:text-white
				prose-a:text-cyan-600 dark:prose-a:text-cyan-400 prose-a:font-semibold hover:prose-a:underline
				prose-code:text-cyan-600 dark:prose-code:text-cyan-300 prose-code:font-mono prose-code:text-sm
				prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800 prose-pre:rounded-2xl
				prose-img:rounded-2xl prose-img:shadow-lg"
			>
				{@html data.html}
			</article>

			<!-- Post-Article Community & Support -->
			<section
				class="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 space-y-8"
			>
				<!-- Author Bio Box -->
				<div
					class="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 flex items-start gap-4"
				>
					<img
						src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_fit/https://matiashernandez.dev/me-optimized.png"
						alt="Matías Hernández"
						class="w-14 h-14 rounded-2xl object-cover ring-2 ring-cyan-500/30 flex-shrink-0"
					/>
					<div class="space-y-2">
						<div class="font-extrabold text-base text-zinc-900 dark:text-white">
							Matías Hernández
						</div>
						<p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
							{data.article.lang === 'es'
								? 'Ayudo a equipos de software en LatAm a trabajar con agentes de IA con proceso y métricas. 17 años en software de producción, instructor en egghead.io.'
								: 'I help software teams in LatAm ship with AI agents, with process and metrics. 17 years in production software, egghead.io instructor.'}
							<a href="/trabaja-conmigo" class="font-semibold text-cyan-700 hover:underline dark:text-cyan-400">
								{data.article.lang === 'es' ? 'Trabaja conmigo →' : 'Work with me →'}
							</a>
						</p>
						<div class="flex items-center gap-4 text-xs font-semibold text-cyan-600 dark:text-cyan-400 pt-1">
							<a href="https://twitter.com/matiasfha" target="_blank" rel="noopener noreferrer" class="hover:underline">
								Twitter @matiasfha
							</a>
							<a href="https://github.com/matiasfha" target="_blank" rel="noopener noreferrer" class="hover:underline">
								GitHub
							</a>
							<a href="https://www.cafecon.tech" target="_blank" rel="noopener noreferrer" class="hover:underline">
								Café con Tech
							</a>
						</div>
					</div>
				</div>
			</section>

			<!-- Related Articles Section -->
			{#if data.relatedArticles.length > 0}
				<section class="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
					<h3 class="text-xl font-black text-zinc-900 dark:text-white tracking-tight mb-6">
						{data.article.lang === 'es' ? 'Artículos Relacionados' : 'Related Articles'}
					</h3>

					<div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
						{#each data.relatedArticles as related}
							<a
								href={`/blog/${related.slug}`}
								class="group p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800 hover:border-cyan-500/40 transition flex flex-col justify-between hover:shadow-lg hover:shadow-cyan-500/5"
							>
								<div class="space-y-2">
									{#if related.banner}
										<div class="aspect-video w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 mb-2">
											<img
												src={related.banner}
												alt={related.title}
												class="w-full h-full object-cover group-hover:scale-105 transition-transform"
											/>
										</div>
									{/if}
									<span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
										{related.lang.toUpperCase()}
									</span>
									<h4 class="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
										{related.title}
									</h4>
								</div>
								<span class="text-xs text-zinc-500 dark:text-zinc-400 mt-4 block">
									{formatDate(related.publishedAt)}
								</span>
							</a>
						{/each}
					</div>
				</section>
			{/if}
		</div>

		<!-- Sticky Sidebar Column (TOC & Fast Navigation) -->
		<aside class="lg:col-span-4 hidden lg:block">
			<div class="sticky top-24 space-y-6">
				<!-- Table of Contents -->
				{#if data.toc.length > 0}
					<div
						class="p-6 rounded-3xl bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 backdrop-blur-sm shadow-sm"
					>
						<div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white mb-4">
							<BookOpen class="w-4 h-4 text-cyan-500" />
							<span>{data.article.lang === 'es' ? 'En esta página' : 'On this page'}</span>
						</div>

						<nav class="space-y-2 text-sm max-h-[calc(100vh-250px)] overflow-y-auto pr-1">
							{#each data.toc as item}
								<a
									href={`#${item.id}`}
									class={`block text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors leading-snug ${
										item.depth === 2 ? 'pl-2 text-xs font-medium' : item.depth === 3 ? 'pl-4 text-xs opacity-80' : 'font-semibold'
									}`}
								>
									{item.text}
								</a>
							{/each}
						</nav>
					</div>
				{/if}
			</div>
		</aside>
	</div>
</div>
