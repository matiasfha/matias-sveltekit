<script lang="ts">
	import type { PageData } from './$types.js';
	import { coverSrc as coverSrcFor } from '#lib/cover.ts';
	import { Check, Link2 } from 'lucide-svelte';

	import YouTubeEmbed from '$components/YouTubeEmbed.svelte';
	import HandNumber from '$components/HandNumber.svelte';
	import InlineSignup from '$components/InlineSignup.svelte';
	import JsonLd from '$components/JsonLd.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import SeriesNav from '$components/SeriesNav.svelte';
	import { page } from '$app/state';
	import { CONTACT_EMAIL, SOCIAL, articlePromo, themeTitle } from '#lib/site.ts';
	import { splitForSignup, topicHref } from '#lib/article.ts';
	import { articleJsonLd, canonicalFor, metaDescription, metaTitle, modifiedAt } from '#lib/seo.ts';
	import { FEATURED_SERIES, seriesHref } from '#lib/series.ts';

	let { data }: { data: PageData } = $props();
	const promo = $derived(articlePromo(data.article.theme));

	let copied = $state(false);

	const es = $derived(data.article.lang === 'es');
	const canonical = $derived(canonicalFor(data.article.slug, data.article.canonical));
	const showSignup = $derived(page.data.newsletterEnabled);
	const body = $derived(showSignup ? splitForSignup(data.html) : { before: data.html, after: '' });
	const minutes = $derived(data.article.readingTime?.match(/\d+/)?.[0] ?? null);
	const versions = $derived(data.translation ? [data.article, data.translation] : []);

	const isArchived = $derived(data.article.era === 'archivo');
	const coverSrc = $derived(coverSrcFor(data.article.banner, 1600));

	// Generated branded card for current posts; archived posts keep their banner when they have one.
	const ogImage = $derived(
		isArchived && data.article.banner
			? data.article.banner
			: `https://matiashernandez.dev/blog/${data.article.slug}/og.png`
	);

	// Old posts carry 20+ SEO tags; the end of the post shows the first three distinct ones.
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

	// Soft navigations keep <html>; the server already sets lang on the first load.
	$effect(() => {
		document.documentElement.lang = data.article.lang;
		return () => {
			document.documentElement.lang = 'es';
		};
	});

	// The section being read, marked in the contents.
	let currentId = $state('');
	$effect(() => {
		const headings = data.toc.map((t) => document.getElementById(t.id)).filter((h) => h !== null);
		const update = () => {
			currentId = headings.findLast((h) => h.getBoundingClientRect().top < 160)?.id ?? '';
		};
		const seen = new IntersectionObserver(update, { rootMargin: '-150px 0px -60% 0px' });
		headings.forEach((h) => seen.observe(h));
		return () => seen.disconnect();
	});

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

	const shareUrl = $derived(encodeURIComponent(`https://matiashernandez.dev/blog/${data.article.slug}`));
	const shareLinks = $derived([
		{ label: 'X', href: `https://x.com/intent/tweet?text=${encodeURIComponent(`"${data.article.title}" de @matiasfha`)}&url=${shareUrl}` },
		{ label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` }
	]);
</script>

<svelte:head>
	<title>{metaTitle(data.article.title)}</title>
	<meta name="description" content={metaDescription(data.article.description || data.article.title)} />
	<meta name="author" content="Matías Hernández" />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="Matías Hernández" />
	<meta property="og:locale" content={es ? 'es_CL' : 'en_US'} />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={data.article.title} />
	<meta property="og:description" content={metaDescription(data.article.description || data.article.title)} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:alt" content={data.article.title} />
	{#if ogImage.endsWith('/og.png')}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	<meta property="article:published_time" content={data.article.publishedAt} />
	<meta property="article:modified_time" content={modifiedAt(data.article)} />
	<meta property="article:author" content="https://matiashernandez.dev/sobre-mi" />
	{#each headerTags as tag}
		<meta property="article:tag" content={tag} />
	{/each}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:creator" content="@matiasfha" />
	<meta name="twitter:image" content={ogImage} />
	<link rel="canonical" href={canonical} />
	{#each versions as v}
		<link rel="alternate" hreflang={v.lang} href="https://matiashernandez.dev/blog/{v.slug}" />
	{/each}
	{#if versions.length}
		<link
			rel="alternate"
			hreflang="x-default"
			href="https://matiashernandez.dev/blog/{(versions.find((v) => v.lang === 'es') ?? data.article).slug}"
		/>
	{/if}
</svelte:head>
<JsonLd
	data={articleJsonLd({
		...data.article,
		image: ogImage,
		series: data.series && {
			name: data.series.name,
			href: seriesHref(data.series.name),
			part: data.series.part
		}
	})}
/>

{#snippet contents()}
	<ul class="space-y-3 text-sm leading-snug">
		{#each data.toc.filter((t) => t.depth === 2) as item}
			<li>
				<a
					href="#{item.id}"
					aria-current={currentId === item.id ? 'location' : undefined}
					class="block transition-colors {currentId === item.id
						? 'font-semibold text-zinc-950 dark:text-white'
						: 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'}"
				>
					{item.text}
				</a>
				{#if currentId === item.id}<span class="marker mt-1 w-12" aria-hidden="true"></span>{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<div class="mx-auto max-w-6xl py-4 md:py-10">
	<header class="relative">
		<div class="grid gap-x-12 {data.series ? 'grid-cols-[minmax(0,1fr)_auto]' : 'grid-cols-[minmax(0,1fr)]'}">
			<p class="text-sm font-medium text-zinc-600 dark:text-zinc-400">
				{#if data.series}
					{es ? 'Parte' : 'Part'} {data.series.part} {es ? 'de la serie' : 'of the series'}
					<a href={seriesHref(data.series.name)} class="font-semibold text-zinc-900 underline decoration-zinc-400 underline-offset-4 hover:decoration-current dark:text-white">{data.series.name}</a>
				{:else if isArchived}
					<a href="/blog/archivo" class="underline decoration-zinc-400 underline-offset-4 hover:decoration-current">{es ? 'Archivo' : 'Archive'}</a>
				{:else}
					<a href="/blog" class="underline decoration-zinc-400 underline-offset-4 hover:decoration-current">Blog</a>
				{/if}
			</p>
			{#if data.series}
				<HandNumber
					value={data.series.part}
					class="row-span-2 h-20 text-cyan-500 dark:text-cyan-400 sm:h-40 lg:h-64"
				/>
			{/if}
			<div class="{data.series ? 'col-span-2 sm:col-span-1' : ''} mt-4">
				<h1 class="max-w-[20ch] text-balance break-words text-4xl font-black leading-[1.05] tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
					{data.article.title}
				</h1>
				{#if data.article.description}
					<p class="mt-6 max-w-[60ch] text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
						{data.article.description}
					</p>
				{/if}
			</div>
		</div>

		<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-600 dark:text-zinc-400">
			<a href="/sobre-mi" class="flex items-center gap-3 font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-white">
				<img
					src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_88/https://matiashernandez.dev/me-optimized.png"
					alt=""
					width="40"
					height="40"
					class="h-10 w-10 rounded-full object-cover"
				/>
				Matías Hernández
			</a>
			<time datetime={data.article.publishedAt}>{formatDate(data.article.publishedAt)}</time>
			{#if minutes}<span>{minutes} min {es ? 'de lectura' : 'read'}</span>{/if}
			{#if data.translation}
				<a href="/blog/{data.translation.slug}" hreflang={data.translation.lang} class="link-quiet">
					{es ? 'Read in English' : 'Leer en español'}
				</a>
			{/if}
		</div>

		{#if isArchived}
			<p class="mt-8 max-w-3xl rounded-2xl bg-zinc-100 p-5 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
				{#if es}
					Este artículo es de {new Date(data.article.publishedAt).getFullYear()} y puede estar desactualizado. Ahora escribo
					sobre IA para developers:
					<a href={seriesHref(FEATURED_SERIES)} class="font-semibold text-zinc-900 underline underline-offset-4 dark:text-white">empieza por la serie</a>.
				{:else}
					This post is from {new Date(data.article.publishedAt).getFullYear()} and may be out of date.
				{/if}
			</p>
		{/if}

		{#if data.article.banner}
			<figure class="mt-10">
				<img
					src={coverSrc}
					alt=""
					width="1600"
					height="800"
					fetchpriority="high"
					decoding="async"
					class="aspect-[2/1] w-full rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-900 lg:aspect-[5/2]"
				/>
				{#if data.article.bannerCredit}
					<figcaption class="mt-3 text-right text-xs text-zinc-600 dark:text-zinc-400">
						{es ? 'Foto' : 'Photo'}:
						{#if data.article.bannerCreditUrl}
							<a href={data.article.bannerCreditUrl} target="_blank" rel="noopener noreferrer" class="underline underline-offset-2 hover:text-zinc-900 dark:hover:text-white">{data.article.bannerCredit}</a>
						{:else}
							{data.article.bannerCredit}
						{/if}
					</figcaption>
				{/if}
			</figure>
		{/if}
	</header>

	<div class="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
		<div class="min-w-0">
			{#if data.toc.filter((t) => t.depth === 2).length > 2}
				<details class="mb-10 border-y border-zinc-200 py-4 dark:border-zinc-800 lg:hidden">
					<summary class="cursor-pointer font-semibold text-zinc-900 dark:text-white">{es ? 'En este artículo' : 'In this article'}</summary>
					<div class="mt-4">{@render contents()}</div>
				</details>
			{/if}

			{#if data.article.youtubeUrl}
				<div class="mb-10 max-w-3xl">
					<YouTubeEmbed url={data.article.youtubeUrl} title={data.article.title} />
				</div>
			{/if}

			<article>
				<div class="article-body">{@html body.before}</div>
				{#if body.after}
					<InlineSignup upcoming={data.series?.upcoming} lang={data.article.lang} />
					<div class="article-body">{@html body.after}</div>
				{/if}
			</article>

			<div class="mt-12 flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-3 text-sm">
				<button onclick={copyUrl} class="link-quiet min-h-[44px]" aria-live="polite">
					{#if copied}
						<Check class="h-4 w-4" aria-hidden="true" />{es ? 'Enlace copiado' : 'Link copied'}
					{:else}
						<Link2 class="h-4 w-4" aria-hidden="true" />{es ? 'Copiar enlace' : 'Copy link'}
					{/if}
				</button>
				{#each shareLinks as share}
					<a href={share.href} target="_blank" rel="noopener noreferrer" class="link-quiet min-h-[44px]">
						{es ? 'Compartir en' : 'Share on'} {share.label}
					</a>
				{/each}
			</div>
		</div>

		<aside class="hidden lg:block">
			{#if data.toc.length > 0}
				<nav aria-labelledby="contents-title" class="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pb-4">
					<p id="contents-title" class="mb-4 text-sm font-bold text-zinc-900 dark:text-white">{es ? 'En este artículo' : 'In this article'}</p>
					{@render contents()}
				</nav>
			{/if}
		</aside>
	</div>

	{#if data.article.shortUrl}
		<section class="mt-16 max-w-3xl space-y-4">
			<h2 class="text-2xl font-black tracking-tight text-zinc-900 dark:text-white">{es ? 'En un minuto' : 'In one minute'}</h2>
			<YouTubeEmbed url={data.article.shortUrl} title="{data.article.title} (Short)" vertical />
		</section>
	{/if}

	{#if es && showSignup}
		<div class="mt-16"><NewsletterBox tag="post" /></div>
	{/if}

	<div class="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
		<div class="min-w-0 space-y-14">
			{#if data.series}
				<SeriesNav name={data.series.name} parts={data.series.parts} upcoming={data.series.upcoming} lang={data.article.lang} />
			{/if}

			{#if data.relatedArticles.length > 0}
				<section aria-labelledby="related-title">
					<h2 id="related-title" class="text-2xl font-black tracking-tight text-zinc-900 dark:text-white">
						{es ? 'Sigue leyendo' : 'Keep reading'}
					</h2>
					<ul class="mt-6">
						{#each data.relatedArticles as related (related.slug)}
							<li class="border-t border-zinc-200 dark:border-zinc-800">
								<a href="/blog/{related.slug}" class="group block py-4">
									<span class="font-semibold leading-snug text-zinc-900 underline-offset-4 group-hover:underline dark:text-white">{related.title}</span>
									<span class="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">{formatDate(related.publishedAt)}</span>
								</a>
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</div>
		<div class="min-w-0 space-y-14">
			<section class="flex items-start gap-5 border-t border-zinc-200 pt-6 dark:border-zinc-800">
				<img
					src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_160/https://matiashernandez.dev/me-optimized.png"
					alt="Matías Hernández"
					width="80"
					height="80"
					loading="lazy"
					class="h-20 w-20 shrink-0 rounded-2xl object-cover"
				/>
				<div class="space-y-3 text-zinc-600 dark:text-zinc-400">
					<p>
						{#if es}
							Soy <strong class="text-zinc-900 dark:text-white">Matías Hernández</strong>. Llevo casi dos décadas en software de
							producción y enseño en egghead.io. También <a href="/trabaja-conmigo" class="underline underline-offset-4">trabajo con equipos</a>.
						{:else}
							I'm <strong class="text-zinc-900 dark:text-white">Matías Hernández</strong>. I have spent almost two decades in production
							software and teach on egghead.io. I also <a href="/trabaja-conmigo" class="underline underline-offset-4">work with teams</a>.
						{/if}
					</p>
					<p class="flex flex-wrap gap-x-5 gap-y-2">
						<a href={questionMailto} class="link-quiet">{es ? 'Hazme una pregunta sobre este artículo' : 'Ask me about this post'}</a>
						<a href={SOCIAL.x} target="_blank" rel="noopener noreferrer" class="link-quiet">X</a>
						<a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" class="link-quiet">GitHub</a>
					</p>
				</div>
			</section>

			{#if promo}
				<section class="space-y-2 border-t border-zinc-200 pt-6 dark:border-zinc-800">
					<h2 class="text-lg font-bold text-zinc-900 dark:text-white">{promo.title}</h2>
					<p class="text-zinc-600 dark:text-zinc-400">{promo.text}</p>
					<a href={promo.href} class="link-quiet">{promo.label}</a>
				</section>
			{/if}
		</div>
	</div>

	{#if headerTags.length || themeTitle(data.article.theme)}
		<ul class="mt-12 flex flex-wrap gap-2" aria-label={es ? 'Temas' : 'Topics'}>
			{#if themeTitle(data.article.theme)}
				<li><a href="/blog?tema={data.article.theme}" class="badge py-1.5 hover:border-zinc-400 dark:hover:border-zinc-500">{themeTitle(data.article.theme)}</a></li>
			{/if}
			{#each headerTags as tag}
				<li><a href={topicHref(tag)} class="badge py-1.5 hover:border-zinc-400 dark:hover:border-zinc-500">{tag}</a></li>
			{/each}
		</ul>
	{/if}
</div>
