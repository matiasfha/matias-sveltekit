<script lang="ts">
	import type { PageData } from './$types.js';
	import ArticleEditor from '$components/admin/ArticleEditor.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Edit: {data.article.title} | Backoffice</title>
</svelte:head>

<ArticleEditor article={data.article} kitConfigured={data.kitConfigured} />
