<script lang="ts">
	import getOgImage from '#lib/utils/getOgImage.ts';
	export let title: string;
	export let description: string = undefined;
	export let keywords: string[] = undefined;
	export let canonical: string = undefined;
	const siteUrl = 'https://matiashernandez.dev';
	const image = getOgImage({ text: title, tags: keywords ?? [] });
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="twitter:creator" content="@matiasfha" />
	<meta property="og:type" content="website" />
	<meta name="twitter:site" content="@matiasfha" />
	<meta property="og:site_name" content="Matías Hernández" />
	<meta property="og:locale" content="es_CL" />
	{#if description}
		<meta name="description" content={description} />
		<meta property="og:description" content={description} />
		<meta name="twitter:description" content={description} />
	{/if}
	{#if canonical}
		<link rel="canonical" href={canonical} />
		<meta property="og:url" content={canonical} />
	{:else}
		<link rel="canonical" href={siteUrl} />
		<meta property="og:url" content={siteUrl} />
	{/if}
	{#if keywords}
		<meta name="keywords" content={keywords.join(', ')} />
	{/if}
	<meta property="og:title" content={title} />
	<meta property="og:image" content={image} />
	<meta property="og:image:alt" content={title} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:image" content={image} />
	<link href="https://twitter.com/matiasfha" rel="me">
</svelte:head>
