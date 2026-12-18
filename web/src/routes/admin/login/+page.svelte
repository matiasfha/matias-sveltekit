<script lang="ts">
	import type { PageData } from './$types.js';
	import { Shield, Sparkles, ArrowRight } from 'lucide-svelte';

	import { createAuthClient } from 'better-auth/svelte';

	let { data } = $props<{ data: PageData }>();

	const authClient = createAuthClient();
	let error = $state('');

	async function signInWithGitHub() {
		error = '';
		const res = await authClient.signIn.social({ provider: 'github', callbackURL: data.redirectTo });
		if (res.error) error = res.error.message ?? 'Could not start GitHub sign-in';
	}
</script>

<svelte:head>
	<title>Admin Login | Matías Hernández</title>
</svelte:head>

<div class="min-h-[70vh] flex items-center justify-center px-4">
	<div
		class="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl space-y-8"
	>
		<!-- Header -->
		<div class="text-center space-y-2">
			<div
				class="w-14 h-14 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 flex items-center justify-center mx-auto"
			>
				<Shield class="w-7 h-7" />
			</div>
			<h1 class="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
				Backoffice Access
			</h1>
			<p class="text-sm text-zinc-500 dark:text-zinc-400">
				Manage articles, instant publishing, and offline backups.
			</p>
		</div>

		<!-- Login Options -->
		<div class="space-y-4">
			{#if data.denied}
				<p class="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
					This account doesn't have access to the backoffice.
				</p>
			{/if}
			{#if error}
				<p class="text-sm text-red-600 dark:text-red-400" role="alert">{error}</p>
			{/if}
			<!-- GitHub OAuth -->
			<button
				type="button"
				onclick={signInWithGitHub}
				class="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-sm transition shadow-md"
			>
				<svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
					/>
				</svg>
				<span>Continue with GitHub</span>
			</button>

			<!-- Dev Quick Login (local development only) -->
			{#if data.isDev}
				<div class="relative py-2">
					<div class="absolute inset-0 flex items-center">
						<div class="w-full border-t border-zinc-200 dark:border-zinc-800"></div>
					</div>
					<div class="relative flex justify-center text-xs uppercase">
						<span class="bg-white dark:bg-zinc-900 px-2 text-zinc-400 font-semibold">
							Local Development
						</span>
					</div>
				</div>

				<p class="text-xs text-center text-zinc-500">
					Set <code>DEV_BYPASS_AUTH=true</code> in <code>.env</code> to skip sign-in locally.
				</p>
			{/if}
		</div>

		<!-- Footer notice -->
		<p class="text-xs text-center text-zinc-400">
			Protected backoffice with Better Auth session validation.
		</p>
	</div>
</div>
