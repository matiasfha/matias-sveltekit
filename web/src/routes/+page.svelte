<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';
	import ModernHero from '$components/ModernHero.svelte';
	import ThemesSection from '$components/ThemesSection.svelte';
	import ScannerTeaser from '$components/ScannerTeaser.svelte';
	import LatestArticlesSection from '$components/LatestArticlesSection.svelte';
	import StatsSection from '$components/StatsSection.svelte';
	import WorkWithMeTeaser from '$components/WorkWithMeTeaser.svelte';
	import LatestVideoSection from '$components/LatestVideoSection.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Matías Hernández — Ingeniería AI-native para equipos de software"
	keywords={[
		'Matías Hernández',
		'AI-native',
		'Claude Code',
		'agentes',
		'ingeniería de software',
		'TypeScript',
		'React',
		'Ley 21.719'
	]}
	description="Ayudo a equipos de software en LatAm a trabajar con agentes de IA con procesos, evals y métricas. Artículos, videos y consultoría."
	canonical="https://matiashernandez.dev"
/>

<ModernHero />
{#if data.latestVideo?.youtubeUrl}
	<LatestVideoSection video={data.latestVideo} />
{/if}
<ThemesSection />
{#if data.newsletterEnabled}
	<section class="section"><NewsletterBox tag="home" /></section>
{/if}
<LatestArticlesSection
	articles={data.articles}
	archivedCount={data.archivedCount}
	nextPublication={data.nextPublication}
/>
<ScannerTeaser />
{#if data.stats}
	<StatsSection stats={data.stats} />
{/if}
<WorkWithMeTeaser />
