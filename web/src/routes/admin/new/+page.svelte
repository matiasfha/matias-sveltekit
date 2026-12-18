<script lang="ts">
	import type { PageData } from './$types.js';
	import ArticleEditor from '$components/admin/ArticleEditor.svelte';

	let { data } = $props<{ data: PageData }>();
</script>

<svelte:head>
	<title>New Article | Backoffice</title>
</svelte:head>

<ArticleEditor article={data.article} isNew={true} />
