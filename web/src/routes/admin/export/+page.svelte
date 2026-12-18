<script lang="ts">
	import type { ActionData, PageData } from './$types.js';
	import { Download, RefreshCw, CheckCircle, ArrowLeft, HardDrive, FileCode } from 'lucide-svelte';

	let { data, form } = $props<{ data: PageData; form: ActionData }>();
	let isSyncing = $state(false);
</script>

<svelte:head>
	<title>Markdown Export & Backup | Backoffice</title>
</svelte:head>

<div class="max-w-3xl mx-auto space-y-8">
	<!-- Top Bar -->
	<div class="flex items-center gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
		<a
			href="/admin"
			class="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition"
		>
			<ArrowLeft class="w-5 h-5" />
		</a>
		<div>
			<h1 class="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
				Markdown Export & Backup
			</h1>
			<p class="text-xs text-zinc-500 dark:text-zinc-400">
				Maintain 100% data ownership and Git parity.
			</p>
		</div>
	</div>

	<!-- Status Card -->
	{#if form?.success}
		<div
			class="p-5 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-4 text-emerald-800 dark:text-emerald-200"
		>
			<div class="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
				<CheckCircle class="w-6 h-6" />
			</div>
			<div>
				<h3 class="font-bold text-sm">Sync Completed Successfully</h3>
				<p class="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">
					Exported {form.syncedCount} articles into <code>src/routes/blog/post/[slug]/+page.svx</code>.
				</p>
			</div>
		</div>
	{/if}

	<!-- Sync Cards -->
	<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
		<!-- Sync to Git / Disk -->
		<div
			class="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4 flex flex-col justify-between"
		>
			<div class="space-y-3">
				<div
					class="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center"
				>
					<HardDrive class="w-6 h-6" />
				</div>
				<h3 class="text-lg font-bold text-zinc-900 dark:text-white">
					Sync Articles to Git Workspace
				</h3>
				<p class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
					Serializes all {data.articlesCount} articles from SQLite/Turso into YAML frontmatter + Markdown SVX files in your repository.
				</p>
			</div>

			<form method="POST" action="?/syncToDisk" onsubmit={() => (isSyncing = true)}>
				<button
					type="submit"
					disabled={isSyncing}
					class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-zinc-950 font-bold text-sm transition shadow-md"
				>
					<RefreshCw class={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
					<span>{isSyncing ? 'Syncing...' : 'Sync to Git Files'}</span>
				</button>
			</form>
		</div>

		<!-- CLI Command Info -->
		<div
			class="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4 flex flex-col justify-between"
		>
			<div class="space-y-3">
				<div
					class="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center"
				>
					<FileCode class="w-6 h-6" />
				</div>
				<h3 class="text-lg font-bold text-zinc-900 dark:text-white">
					CLI Terminal Export
				</h3>
				<p class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
					You can also export posts anytime directly from terminal using your local pnpm script:
				</p>
			</div>

			<div class="p-3.5 rounded-2xl bg-zinc-900 text-zinc-200 font-mono text-xs overflow-x-auto border border-zinc-800">
				<code>pnpm export-posts</code>
			</div>
		</div>
	</div>
</div>
