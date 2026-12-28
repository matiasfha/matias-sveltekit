<script lang="ts">
	import type { PageData } from './$types.js';
	import { coverSrc as coverSrcFor } from '#lib/cover.ts';
	import {
		Calendar,
		Clock,
		Globe,
		Share2,
		ArrowLeft,
		Check,
		BookOpen,
		MessageSquare
	} from 'lucide-svelte';

	import YouTubeEmbed from '$components/YouTubeEmbed.svelte';
	import Callout from '$components/Callout.svelte';
	import ArticleCard from '$components/ArticleCard.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import SeriesNav from '$components/SeriesNav.svelte';
	import { page } from '$app/state';
	import { BOOKING_URL, CONTACT_EMAIL, PODCAST_URL, themeTitle } from '#lib/site.ts';

	const firstTag = (tags: string | string[] | null) => {
		if (Array.isArray(tags)) return tags[0] ?? null;
		try {
			return JSON.parse(tags || '[]')[0] ?? null;
		} catch {
			return null;
		}
	};

	let { data }: { data: PageData } = $props();

	let copied = $state(false);

	const isArchived = $derived(data.article.era === 'archivo');
	const coverSrc = $derived(coverSrcFor(data.article.banner, 1600));

	// Generated branded card for current posts; archived posts keep their banner when they have one.
	const ogImage = $derived(
		isArchived && data.article.banner
			? data.article.banner
			: `https://matiashernandez.dev/blog/${data.article.slug}/og.png`
	);

	// Old posts carry 20+ SEO tags; the header shows the first three distinct ones.
	const headerTags = $derived.by(() => {
		const seen = new Set<string>();
		return data.article.tags.filter((t) => {
			const k = t.trim().toLowerCase();
			if (!k || seen.has(k)) return false;
			seen.add(k);
			return true;
		}).slice(0, 3);
	});

	const questionMailto = $derived(
		`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Pregunta: ${data.article.title}`)}`
	);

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
	<meta property="og:image" content={ogImage} />
	{#if ogImage.endsWith('/og.png')}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={ogImage} />
	<meta property="og:type" content="article" />
	<link rel="canonical" href={`https://matiashernandez.dev/blog/${data.article.slug}`} />
	{#if data.translation}
		{@const versions = [data.article, data.translation]}
		{#each versions as v}
			<link rel="alternate" hreflang={v.lang} href={`https://matiashernandez.dev/blog/${v.slug}`} />
		{/each}
		<link
			rel="alternate"
			hreflang="x-default"
			href={`https://matiashernandez.dev/blog/${(versions.find((v) => v.lang === 'es') ?? data.article).slug}`}
		/>
	{/if}
</svelte:head>

<div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
	<!-- Navigation & Breadcrumbs -->
	<nav aria-label="Breadcrumb" class="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 mb-8">
		<a
			href={isArchived ? '/blog/archivo' : '/blog'}
			class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap hover:text-zinc-950 dark:hover:text-white transition-colors"
		>
			<ArrowLeft class="w-4 h-4" aria-hidden="true" />
			<span>
				{#if isArchived}
					{data.article.lang === 'es' ? 'Volver al archivo' : 'Back to the archive'}
				{:else}
					{data.article.lang === 'es' ? 'Volver al Blog' : 'Back to Blog'}
				{/if}
			</span>
		</a>
		<span class="hidden sm:inline" aria-hidden="true">/</span>
		<span class="hidden sm:inline truncate max-w-xs md:max-w-md text-zinc-700 dark:text-zinc-300 font-medium" aria-current="page">
			{data.article.title}
		</span>
	</nav>

	{#if isArchived}
		<div class="mb-4">
			<Callout
				action={{ href: '/blog', label: data.article.lang === 'es' ? 'Ver artículos recientes' : 'Latest posts' }}
			>
				<p>
					{data.article.lang === 'es'
						? 'Parte del archivo · Puede estar desactualizado'
						: 'Part of the archive · May be out of date'}
				</p>
			</Callout>
		</div>
	{/if}

	<!-- Bilingual Translation Notice Banner -->
	{#if data.translation}
		<div class="mb-8">
			<Callout
				action={{
					href: `/blog/${data.translation.slug}`,
					label: data.article.lang === 'es' ? 'Read in English' : 'Leer en español'
				}}
			>
				<p class="flex items-center gap-2">
					<Globe class="h-4 w-4 shrink-0" aria-hidden="true" />
					{data.article.lang === 'es' ? 'También en inglés:' : 'Also in Spanish:'}
					<span class="font-medium">"{data.translation.title}"</span>
				</p>
			</Callout>
		</div>
	{/if}

	<!-- Article Header -->
	<header class="space-y-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
		<div class="flex flex-wrap items-center gap-2">
			{#if themeTitle(data.article.theme)}
				<a href="/blog?tema={data.article.theme}" class="badge py-1.5 font-semibold hover:border-zinc-400 dark:hover:border-zinc-500">{themeTitle(data.article.theme)}</a>
			{/if}
			<!-- Language Badge -->
			<span class="badge py-1.5">{data.article.lang === 'es' ? 'Español' : 'English'}</span>

			{#each headerTags as tag}
				<a href="/topic/{encodeURIComponent(tag.trim().toLowerCase())}" class="badge py-1.5 font-medium hover:border-zinc-400 dark:hover:border-zinc-500">#{tag}</a>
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
					alt=""
					width="44"
					height="44"
					class="w-11 h-11 rounded-full ring-1 ring-zinc-200 dark:ring-zinc-800 object-cover"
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
					class="inline-flex h-11 items-center gap-1.5 px-3 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 transition"
					aria-live="polite"
				>
					{#if copied}
						<Check class="w-3.5 h-3.5 text-emerald-500" />
						<span class="text-emerald-600 dark:text-emerald-400">{data.article.lang === 'es' ? '¡Copiado!' : 'Copied!'}</span>
					{:else}
						<Share2 class="w-3.5 h-3.5" />
						<span>{data.article.lang === 'es' ? 'Copiar enlace' : 'Copy link'}</span>
					{/if}
				</button>

				<a
					href={twitterShareUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] text-zinc-600 dark:text-zinc-300 transition"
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
					class="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-[#0077b5]/10 hover:text-[#0077b5] text-zinc-600 dark:text-zinc-300 transition"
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
			<figure class="mt-8">
				<div class="relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-zinc-900">
					<img
						src={coverSrc}
						alt=""
						width="1600"
						height="800"
						fetchpriority="high"
						decoding="async"
						class="h-full w-full object-cover"
					/>
				</div>
				{#if data.article.bannerCredit}
					<figcaption class="mt-3 text-right text-xs text-zinc-500 dark:text-zinc-400">
						{data.article.lang === 'es' ? 'Foto' : 'Photo'}:
						{#if data.article.bannerCreditUrl}
							<a href={data.article.bannerCreditUrl} target="_blank" rel="noopener noreferrer" class="underline decoration-zinc-400/60 underline-offset-2 hover:text-zinc-900 dark:hover:text-white">{data.article.bannerCredit}</a>
						{:else}
							{data.article.bannerCredit}
						{/if}
					</figcaption>
				{/if}
			</figure>
		{/if}
	</header>

	{#if data.series}
		<div class="mt-8 max-w-[70ch]">
			<SeriesNav {...data.series} prev={null} next={null} lang={data.article.lang} />
		</div>
	{/if}

	<!-- Main Content Area with Sticky TOC Sidebar -->
	<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
		<!-- Article Content Column -->
		<div class="lg:col-span-8 min-w-0">
			{#if data.article.youtubeUrl}
				<div class="mb-10 space-y-3">
					<p class="eyebrow">{data.article.lang === 'es' ? 'Mira la versión en video' : 'Watch the video version'}</p>
					<YouTubeEmbed url={data.article.youtubeUrl} title={data.article.title} />
				</div>
			{/if}

			<!-- Body Rendered HTML with Prose Styling -->
			<article
				class="prose prose-zinc dark:prose-invert prose-lg max-w-[70ch]
				prose-headings:font-black prose-headings:tracking-tight prose-headings:text-zinc-900 dark:prose-headings:text-white dark:prose-strong:text-white
				prose-h2:mt-16 prose-h3:mt-12
				prose-a:text-cyan-700 dark:prose-a:text-cyan-400 prose-a:font-semibold prose-a:underline prose-a:decoration-1 prose-a:underline-offset-4
				prose-code:text-cyan-700 dark:prose-code:text-cyan-300 prose-code:font-mono prose-code:text-[0.85em]
				prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800 prose-pre:rounded-xl prose-pre:text-sm prose-pre:leading-relaxed
				prose-img:rounded-2xl"
			>
				{@html data.html}
			</article>

			{#if data.article.shortUrl}
				<div class="mt-12 space-y-3">
					<p class="eyebrow">{data.article.lang === 'es' ? 'En un minuto' : 'In one minute'}</p>
					<YouTubeEmbed url={data.article.shortUrl} title="{data.article.title} (Short)" vertical />
				</div>
			{/if}

			{#if data.series && (data.series.prev || data.series.next)}
				<div class="mt-12 max-w-[70ch]">
					<SeriesNav {...data.series} lang={data.article.lang} />
				</div>
			{/if}

			{#if page.data.newsletterEnabled}
				<div class="mt-16"><NewsletterBox tag="post" /></div>
			{/if}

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
						alt=""
						width="56"
						height="56"
						loading="lazy"
						class="w-14 h-14 rounded-2xl object-cover ring-1 ring-zinc-200 dark:ring-zinc-800 flex-shrink-0"
					/>
					<div class="space-y-2">
						<div class="font-extrabold text-base text-zinc-900 dark:text-white">
							Matías Hernández
						</div>
						<p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
							{data.article.lang === 'es'
								? 'Ayudo a equipos de software en LatAm a trabajar con agentes de IA con proceso y métricas. Casi dos décadas en software de producción, instructor en egghead.io.'
								: 'I help software teams in LatAm ship with AI agents, with process and metrics. Almost two decades in production software, egghead.io instructor.'}
							<a href="/trabaja-conmigo" class="link-quiet">
								{data.article.lang === 'es' ? 'Trabaja conmigo →' : 'Work with me →'}
							</a>
						</p>
						<div class="flex items-center gap-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300 pt-1">
							<a href="https://x.com/matiasfha" target="_blank" rel="noopener noreferrer" class="hover:underline">
								X @matiasfha
							</a>
							<a href="https://github.com/matiasfha" target="_blank" rel="noopener noreferrer" class="hover:underline">
								GitHub
							</a>
							<a href={PODCAST_URL} target="_blank" rel="noopener noreferrer" class="hover:underline">
								Café con Tech
							</a>
						</div>
					</div>
				</div>

				<!-- Question about the article: start a conversation -->
				<div class="space-y-2">
					<h2 class="text-lg font-black text-zinc-900 dark:text-white tracking-tight">
						{data.article.lang === 'es' ? '¿Tienes una pregunta sobre este artículo?' : 'Have a question about this article?'}
					</h2>
					<p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
						{data.article.lang === 'es'
							? 'Escríbeme y te respondo. Si es sobre cómo aplicarlo en tu equipo, también podemos verlo en una revisión gratuita de 30 minutos.'
							: 'Email me and I will reply. If it is about applying it in your team, we can also cover it in a free 30-minute review.'}
					</p>
					<div class="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
						<a href={questionMailto} class="link-quiet">
							{data.article.lang === 'es' ? 'Escríbeme →' : 'Email me →'}
						</a>
						<a href={BOOKING_URL} class="link-quiet">
							{data.article.lang === 'es' ? 'Agenda una revisión' : 'Book a review'}
						</a>
					</div>
				</div>

				<!-- One related CTA, picked by theme: team posts → consulting, the rest → the scanner -->
				{#if data.article.theme === 'ai-native'}
					<Callout tone="accent" title="¿Tu equipo quiere trabajar así?" action={{ href: '/trabaja-conmigo', label: 'Cómo trabajo con equipos' }}>
						<p>Diagnóstico y acompañamiento para que tu equipo entregue con agentes, con proceso y métricas.</p>
					</Callout>
				{:else if data.article.theme}
					<Callout tone="accent" title="Escáner Ley 21.719" action={{ href: '/escaner-ley-21719', label: 'Ver el escáner' }}>
						<p>Una CLI local que te muestra qué datos personales guarda tu código y a dónde los envía.</p>
					</Callout>
				{/if}
			</section>

			<!-- Related Articles Section -->
			{#if data.relatedArticles.length > 0}
				<section class="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
					<h2 class="text-xl font-black text-zinc-900 dark:text-white tracking-tight mb-6">
						{data.article.lang === 'es' ? 'Artículos relacionados' : 'Related articles'}
					</h2>

					<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
						{#each data.relatedArticles as related (related.slug)}
							<ArticleCard
								href="/blog/{related.slug}"
								title={related.title}
								summary={related.description}
								date={related.publishedAt}
								badge={themeTitle(related.theme) ?? firstTag(related.tags)}
								readingTime={related.readingTime}
								hasVideo={!!related.youtubeUrl}
								lang={related.lang}
							/>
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
							<BookOpen class="w-4 h-4" aria-hidden="true" />
							<span>{data.article.lang === 'es' ? 'En esta página' : 'On this page'}</span>
						</div>

						<nav aria-label={data.article.lang === 'es' ? 'En esta página' : 'On this page'} class="space-y-2 text-sm max-h-[calc(100vh-250px)] overflow-y-auto pr-1">
							{#each data.toc as item}
								<a
									href={`#${item.id}`}
									class={`block text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors leading-snug ${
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
