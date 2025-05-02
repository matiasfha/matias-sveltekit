<script lang="ts">
	import { blur } from 'svelte/transition';
	import { afterNavigate } from '$app/navigation';

	$: currentRoute = '/';
	afterNavigate(() => {
		const { pathname } = window.location;
		currentRoute = pathname;
	});

	// @TODO this can go in sanity
	$: menuLinks = [
		{
			title: 'Blog',
			href: '/blog'
		},
		{
			title: 'Podcast',
			href: 'https://www.cafecon.tech'
		},
		{
			title: 'Guest Articles' ,
			href: '/articles'
		},
		{
			title:'Courses' ,
			href: '/courses'
		},
		{
			title: 'About' ,
			href: '/about'
		},
		{
			title: 'Uses' ,
			href: '/uses'
		}
	];
	let menu = false;

</script>

<div class={`px-6 md:px-12 pt-9 pb-4 lg:px-10 lg:pt-12   dark:text-gray-200 text-gray-700`}>
	<nav class="flex items-center justify-between mx-auto">
		<div class="flex flex-row items-center gap-4 md:gap-8 justify-between h-card">
			<a href="https://matiashernandez.dev" rel="me"  class="u-url u-uid">
				<figure class="w-10 ">
					<picture
						><source
							srcset="https://res.cloudinary.com/matiasfha/image/fetch/f_webp,q_auto,c_scale,w_40/https://matiashernandez.dev/logo.png"
							type="image/webp"
						/>
						<img
							width="40"
							height="40"
							src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_40/https://matiashernandez.dev/logo.png"
							alt="Matias Hernández Logo"
						/></picture
					>
				</figure>
			</a>
			<a
				class="underlined whitespace-nowrap text-2xl font-medium focus:outline-none transition hidden md:block p-name"
				href="/"><h2>Matias Hernández</h2></a
			>
		</div>
		<ul class="hidden xl:flex">
			{#each menuLinks as item}
				{#if !item.hide}
					<li class="px-5 py-2">
						<a
							data-sveltekit-prefetch
							class="hover:text-primary underlined focus:text-primary block whitespace-nowrap text-lg font-medium focus:outline-none text-secondary"
							href={item.href}>{item.title}</a
						>
					</li>
				{/if}
			{/each}

		</ul>

		<button
			on:click={() => (menu = !menu)}
			class="xl:hidden self-end z-30 transform duration-500 ease-in-out hover:scale-110 motion-reduce:transform-none  dark:text-white text-ebony-clay-500 m-2 focus:outline-none"
		>
			<svg
				class="h-8 w-8"
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				{#if menu}
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				{:else}
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h16M4 18h7"
					/>
				{/if}
			</svg>
		</button>

		{#if menu}
			<ul
				transition:blur|global={{ duration: 500 }}
				class="flex flex-col w-full h-full dark:bg-ebony-clay-600 bg-gray-500 dark:text-gray-200 text-ebony-clay-600 text-center z-20 fixed top-0 left-0 py-10 overflow-y-auto backdrop-filter backdrop-blur-lg bg-opacity-30"
			>
				{#each menuLinks as item}
					<li
						class="px-5 py-6 text-lg text-left border-b-2 dark:border-ebony-clay-100 border-ebony-clay-600"
					>
						<a
							on:click={() => (menu = !menu)}
							data-sveltekit-prefetch
							class="hover:text-primary underlined focus:text-primary block whitespace-nowrap text-lg font-medium focus:outline-none text-secondary"
							href={item.href}>{item.title}</a
						>
					</li>
				{/each}
			</ul>
		{/if}
	</nav>
</div>
