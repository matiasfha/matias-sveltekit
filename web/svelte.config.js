import path from "node:path";
import { mdsvex } from 'mdsvex';
import mdsvexConfig from './mdsvex.config/index.js';
import preprocess from 'svelte-preprocess';
import adapter from '@sveltejs/adapter-vercel';
import { mdsvexGlobalComponents } from './preprocessors/mdsvexGlobalComponents.js';

export const globalComponents = mdsvexGlobalComponents({
	dir: `$components/mdx`,
	list: [
		'Buzzsprout.svelte',
		'CodeSandbox.svelte',
		'EggheadLesson.svelte',
		'TLDR.svelte',
		'Twitter.svelte',
		'Podcast.svelte',
		'YouTube.svelte',
		'Disclaimer.svelte',
		'StackBlitz.svelte',
		'Warning.svelte'
	],
	extensions: mdsvexConfig.extensions
});

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', ...mdsvexConfig.extensions],

	// Consult https://github.com/sveltejs/svelte-preprocess
	// for more information about preprocessorssg
	preprocess: [
		preprocess({
			postcss: true,
			preserve: ['ld+json', 'partytown']
		}),
		globalComponents,
		mdsvex(mdsvexConfig)
	],

	kit: {
		adapter: adapter(),
		experimental: {
			tracing: { server: true },
			instrumentation: { server: true }
		},
		alias: {
			$components: path.resolve("./src/components"),
			$images: path.resolve("./src/images"),
			$utils: path.resolve("./src/lib/utils")
		}
	}
};

export default config;
