<script lang="ts">
	import type { PageData } from './$types.js';
	import {
		Plus,
		Search,
		FileText,
		CheckCircle2,
		Clock,
		ExternalLink,
		Edit,
		Trash2,
		Globe,
		Download,
		Sparkles,
		Eye
	} from 'lucide-svelte';

	import WeeklyNumbers from '$components/admin/WeeklyNumbers.svelte';
	import AnalyticsPanel from '$components/admin/AnalyticsPanel.svelte';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');
	const nowIso = new Date().toISOString();
	let statusFilter = $state<'all' | 'published' | 'draft'>('all');
	let langFilter = $state<'all' | 'es' | 'en'>('all');
	let deletingId = $state<string | null>(null);

	// Stats
	let totalCount = $derived(data.articles.length);
	let publishedCount = $derived(data.articles.filter((a) => a.status === 'published').length);
	let draftCount = $derived(data.articles.filter((a) => a.status === 'draft').length);
	let esCount = $derived(data.articles.filter((a) => a.lang === 'es').length);
	let enCount = $derived(data.articles.filter((a) => a.lang === 'en').length);

	// Filtered list
	let filteredArticles = $derived.by(() => {
		return data.articles.filter((article) => {
			if (statusFilter !== 'all' && article.status !== statusFilter) {
				return false;
			}
			if (langFilter !== 'all' && article.lang !== langFilter) {
				return false;
			}
			if (searchQuery.trim()) {
				const q = searchQuery.toLowerCase().trim();
				const matchTitle = article.title.toLowerCase().includes(q);
				const matchSlug = article.slug.toLowerCase().includes(q);
				if (!matchTitle && !matchSlug) return false;
			}
			return true;
		});
	});

	function formatDate(iso: string) {
		try {
			return new Date(iso).toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'short',
				day: 'numeric'
			});
		} catch {
			return iso;
		}
	}
</script>

<svelte:head>
	<title>Articles Dashboard | Backoffice</title>
</svelte:head>

<div class="space-y-8">
	<!-- Top Header & Primary Action -->
	<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
		<div>
			<h1 class="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
				Articles Management
			</h1>
			<p class="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
				Author, update, and publish content directly with zero build delays.
			</p>
		</div>

		<div class="flex items-center gap-3">
			<a
				href="/admin/export"
				class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-200 font-semibold text-xs transition border border-zinc-200 dark:border-zinc-700 shadow-sm"
			>
				<Download class="w-4 h-4 text-cyan-500" />
				<span>Export Markdown</span>
			</a>

			<a
				href="/admin/new"
				class="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20"
			>
				<Plus class="w-4 h-4" />
				<span>New Article</span>
			</a>
		</div>
	</div>

	<WeeklyNumbers numbers={data.numbers} />

	<AnalyticsPanel analytics={data.analytics} umamiUrl={data.umamiUrl} />

	<!-- Stats Overview Cards -->
	<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
		<div
			class="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-1"
		>
			<div class="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Total Posts</div>
			<div class="text-3xl font-black text-zinc-900 dark:text-white">{totalCount}</div>
		</div>

		<div
			class="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-1"
		>
			<div class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
				Published
			</div>
			<div class="text-3xl font-black text-emerald-600 dark:text-emerald-400">
				{publishedCount}
			</div>
		</div>

		<div
			class="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-1"
		>
			<div class="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
				Drafts
			</div>
			<div class="text-3xl font-black text-amber-600 dark:text-amber-400">{draftCount}</div>
		</div>

		<div
			class="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-1"
		>
			<div class="text-xs font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
				Languages
			</div>
			<div class="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2 pt-2">
				<span class="px-2 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
					🇪🇸 {esCount}
				</span>
				<span class="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-500/20">
					🇬🇧 {enCount}
				</span>
			</div>
		</div>
	</div>

	<!-- Filter & Search Controls -->
	<div
		class="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4"
	>
		<!-- Search -->
		<div class="relative w-full md:w-80">
			<Search class="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
			<input
				type="text"
				bind:value={searchQuery}
				placeholder="Search by title or slug..."
				class="w-full pl-10 pr-4 py-2 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border-none text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
			/>
		</div>

		<!-- Status & Lang Pills -->
		<div class="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
			<!-- Status Filter -->
			<div class="inline-flex p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-xs font-bold">
				<button
					type="button"
					onclick={() => (statusFilter = 'all')}
					class={`px-3 py-1.5 rounded-xl transition ${
						statusFilter === 'all'
							? 'bg-white dark:bg-zinc-700 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					All Status
				</button>
				<button
					type="button"
					onclick={() => (statusFilter = 'published')}
					class={`px-3 py-1.5 rounded-xl transition ${
						statusFilter === 'published'
							? 'bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
							: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					Published
				</button>
				<button
					type="button"
					onclick={() => (statusFilter = 'draft')}
					class={`px-3 py-1.5 rounded-xl transition ${
						statusFilter === 'draft'
							? 'bg-white dark:bg-zinc-700 text-amber-600 dark:text-amber-400 shadow-sm'
							: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					Drafts
				</button>
			</div>

			<!-- Language Filter -->
			<div class="inline-flex p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-xs font-bold">
				<button
					type="button"
					onclick={() => (langFilter = 'all')}
					class={`px-3 py-1.5 rounded-xl transition ${
						langFilter === 'all'
							? 'bg-white dark:bg-zinc-700 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					All Langs
				</button>
				<button
					type="button"
					onclick={() => (langFilter = 'es')}
					class={`px-3 py-1.5 rounded-xl transition ${
						langFilter === 'es'
							? 'bg-white dark:bg-zinc-700 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					ES
				</button>
				<button
					type="button"
					onclick={() => (langFilter = 'en')}
					class={`px-3 py-1.5 rounded-xl transition ${
						langFilter === 'en'
							? 'bg-white dark:bg-zinc-700 text-cyan-600 dark:text-cyan-400 shadow-sm'
							: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
					}`}
				>
					EN
				</button>
			</div>
		</div>
	</div>

	<!-- Articles Table -->
	<div
		class="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm overflow-hidden"
	>
		<div class="overflow-x-auto">
			<table class="w-full text-left border-collapse text-sm">
				<thead>
					<tr class="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
						<th class="py-4 px-6">Article</th>
						<th class="py-4 px-4">Language</th>
						<th class="py-4 px-4">Status</th>
						<th class="py-4 px-4">Date</th>
						<th class="py-4 px-4 text-right" title="Umami, últimos 30 días">Visitas 30d</th>
						<th class="py-4 px-6 text-right">Actions</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-zinc-200/60 dark:divide-zinc-800/60">
					{#each filteredArticles as article}
						<tr class="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/30 transition-colors group">
							<!-- Article info -->
							<td class="py-4 px-6">
								<div class="flex items-start gap-3">
									{#if article.banner}
										<img
											src={article.banner}
											alt=""
											class="w-12 h-12 rounded-xl object-cover bg-zinc-100 dark:bg-zinc-800 flex-shrink-0"
										/>
									{:else}
										<div
											class="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0"
										>
											<FileText class="w-5 h-5" />
										</div>
									{/if}
									<div class="space-y-1 min-w-0">
										<a
											href={`/admin/edit/${article.id}`}
											class="font-bold text-zinc-900 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition truncate block max-w-lg"
										>
											{article.title}
										</a>
										<div class="text-xs text-zinc-400 font-mono truncate max-w-sm">
											/blog/{article.slug}
										</div>
									</div>
								</div>
							</td>

							<!-- Language -->
							<td class="py-4 px-4">
								<span
									class={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
										article.lang === 'es'
											? 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20'
											: 'bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-500/20'
									}`}
								>
									{article.lang.toUpperCase()}
								</span>
							</td>

							<!-- Status (toggleable via form) -->
							<td class="py-4 px-4">
								<form method="POST" action="?/toggleStatus">
									<input type="hidden" name="id" value={article.id} />
									<input type="hidden" name="currentStatus" value={article.status} />
									<button
										type="submit"
										class={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
											article.status === 'published'
												? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200'
												: 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 hover:bg-amber-200'
										}`}
										title="Click to toggle status"
									>
										{#if article.status === 'published' && article.publishedAt > nowIso}
											<Clock class="w-3.5 h-3.5" />
											<span>Scheduled</span>
										{:else if article.status === 'published'}
											<CheckCircle2 class="w-3.5 h-3.5" />
											<span>Published</span>
										{:else}
											<Clock class="w-3.5 h-3.5" />
											<span>Draft</span>
										{/if}
									</button>
								</form>
							</td>

							<!-- Published Date -->
							<td class="py-4 px-4 text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
								{formatDate(article.publishedAt)}
							</td>

							<!-- Visits (Plausible, 30 days) -->
							<td class="py-4 px-4 text-right text-sm tabular-nums whitespace-nowrap">
								{#await data.visits}
									<span class="text-zinc-300 dark:text-zinc-600">…</span>
								{:then visits}
									{#if visits}
										{@const v = visits[article.slug]}
										<span class="font-semibold text-zinc-900 dark:text-white">{v?.visitors ?? 0}</span>
										<span class="block text-xs text-zinc-400">{v?.pageviews ?? 0} vistas</span>
									{:else}
										<span class="text-zinc-300 dark:text-zinc-600" title="Faltan UMAMI_STATS_USERNAME y UMAMI_STATS_PASSWORD">—</span>
									{/if}
								{/await}
							</td>

							<!-- Actions -->
							<td class="py-4 px-6 text-right">
								<div class="flex items-center justify-end gap-1.5">
									<!-- View live button -->
									<a
										href={`/blog/${article.slug}`}
										target="_blank"
										class="p-2 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
										title="View live post"
									>
										<Eye class="w-4 h-4" />
									</a>

									<!-- Edit button -->
									<a
										href={`/admin/edit/${article.id}`}
										class="p-2 rounded-xl text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10 transition"
										title="Edit article"
									>
										<Edit class="w-4 h-4" />
									</a>

									<!-- Delete button -->
									<form
										method="POST"
										action="?/delete"
										onsubmit={(e) => {
											if (!confirm(`Delete "${article.title}"? This cannot be undone.`)) {
												e.preventDefault();
											}
										}}
									>
										<input type="hidden" name="id" value={article.id} />
										<button
											type="submit"
											class="p-2 rounded-xl text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition"
											title="Delete article"
										>
											<Trash2 class="w-4 h-4" />
										</button>
									</form>
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
