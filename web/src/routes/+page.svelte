<script lang="ts">
	import type { PageData } from './$types';
	import Seo from '$components/Seo.svelte';
	import ModernHero from '$components/ModernHero.svelte';
	import JsonLd from '$components/JsonLd.svelte';
	import ToolsSection from '$components/ToolsSection.svelte';
	import { homeJsonLd } from '#lib/seo.ts';
	import ProductSection from '$components/ProductSection.svelte';
	import { PRODUCTS_LIVE } from '#lib/products.ts';
	import StatsSection from '$components/StatsSection.svelte';
	import WorkWithMeTeaser from '$components/WorkWithMeTeaser.svelte';
	import LatestVideoSection from '$components/LatestVideoSection.svelte';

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

<JsonLd data={homeJsonLd()} />

<ModernHero posts={data.posts} upcoming={data.upcoming} archivedCount={data.archivedCount} />
{#if data.latestVideo?.youtubeUrl}
	<LatestVideoSection video={data.latestVideo} />
{/if}
{#if PRODUCTS_LIVE}
	<ProductSection />
{/if}
<ToolsSection />
{#if data.stats}
	<StatsSection stats={data.stats} />
{/if}
<WorkWithMeTeaser />
