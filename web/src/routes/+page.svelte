<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';
	import ModernHero from '$components/ModernHero.svelte';
	import SeriesSection from '$components/SeriesSection.svelte';
	import ProductSection from '$components/ProductSection.svelte';
	import { PRODUCTS_LIVE } from '#lib/products.ts';
	import ScannerTeaser from '$components/ScannerTeaser.svelte';
	import LatestArticlesSection from '$components/LatestArticlesSection.svelte';
	import StatsSection from '$components/StatsSection.svelte';
	import WorkWithMeTeaser from '$components/WorkWithMeTeaser.svelte';
	import LatestVideoSection from '$components/LatestVideoSection.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Matías Hernández — Trabaja con IA como ingeniero"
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
	description="Una guía práctica por semana, en español, para developers que ya usan IA y quieren ir más allá del chat. Artículos, videos, cursos y talleres."
	canonical="https://matiashernandez.dev"
/>

<ModernHero />
{#if data.latestVideo?.youtubeUrl}
	<LatestVideoSection video={data.latestVideo} />
{/if}
<SeriesSection name={data.series.name} parts={data.series.parts} />
<LatestArticlesSection
	articles={data.articles}
	archivedCount={data.archivedCount}
	nextPublication={data.nextPublication}
/>
{#if data.newsletterEnabled}
	<section class="section"><NewsletterBox tag="home" /></section>
{/if}
{#if PRODUCTS_LIVE}
	<ProductSection />
{/if}
<ScannerTeaser />
{#if data.stats}
	<StatsSection stats={data.stats} />
{/if}
<WorkWithMeTeaser />
