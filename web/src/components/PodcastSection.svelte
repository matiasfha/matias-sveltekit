<script lang="ts">
	import { Headphones, ExternalLink, Radio } from 'lucide-svelte';

	interface Podcast {
		title: string;
		description: string;
		url: string;
		feed: string;
		badge: string;
		image: string;
	}

	let { podcasts = [] } = $props<{ podcasts: Podcast[] }>();
</script>

<section id="podcasts" class="py-16 border-t border-zinc-200/60 dark:border-zinc-800/60">
	<div class="space-y-4 mb-10 text-center md:text-left">
		<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
			<Radio class="w-3.5 h-3.5 animate-pulse" />
			Audio & Community
		</div>
		<h2 class="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
			Podcasts & Audio Shows
		</h2>
		<p class="text-zinc-600 dark:text-zinc-400 max-w-xl text-base">
			Deep dives into software engineering, developer culture, and the challenges of remote distributed work.
		</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
		{#each podcasts as pod}
			<div class="group relative rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 p-6 md:p-8 hover:border-cyan-500/40 dark:hover:border-cyan-500/40 transition-all shadow-sm hover:shadow-xl hover:shadow-cyan-500/5">
				<div class="flex flex-col sm:flex-row gap-6 items-start">
					<!-- Podcast Icon / Avatar -->
					<div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 to-sky-500 flex items-center justify-center text-zinc-950 shrink-0 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
						<Headphones class="w-8 h-8 text-zinc-950" />
					</div>

					<!-- Details -->
					<div class="space-y-3 flex-1">
						<div class="flex items-center justify-between gap-2">
							<span class="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
								{pod.badge}
							</span>
						</div>

						<h3 class="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
							{pod.title}
						</h3>

						<p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
							{pod.description}
						</p>

						<div class="pt-3 flex flex-wrap items-center gap-3">
							<a
								href={pod.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
							>
								Listen to show
								<ExternalLink class="w-3.5 h-3.5" />
							</a>
						</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>
