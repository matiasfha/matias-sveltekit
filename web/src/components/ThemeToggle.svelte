<script lang="ts">
	import { Sun, Moon } from 'lucide-svelte';
	import { onMount } from 'svelte';

	let isDark = $state(true);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
		const stored = localStorage.getItem('theme');
		if (stored) {
			try {
				isDark = JSON.parse(stored).theme === 'dark';
			} catch {
				isDark = stored === 'dark';
			}
		} else {
			isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		}
		updateDOM();
	});

	function toggle() {
		isDark = !isDark;
		localStorage.setItem('theme', JSON.stringify({ theme: isDark ? 'dark' : 'light' }));
		updateDOM();
	}

	function updateDOM() {
		if (isDark) {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	}
</script>

<button
	type="button"
	onclick={toggle}
	aria-label="Toggle dark/light theme"
	class="inline-flex items-center justify-center p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
>
	{#if !mounted}
		<span class="w-5 h-5 block"></span>
	{:else if isDark}
		<Sun class="w-5 h-5 text-amber-400" />
	{:else}
		<Moon class="w-5 h-5 text-zinc-700" />
	{/if}
</button>
