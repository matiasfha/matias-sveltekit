import { mdsvex } from 'mdsvex';
import mdsvexConfig from './mdsvex.config/index.js';
import preprocess from 'svelte-preprocess';
import adapter from '@sveltejs/adapter-vercel';
import { mdsvexGlobalComponents } from './preprocessors/mdsvexGlobalComponents.js';
import { sveltekit } from '@sveltejs/kit/vite';
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import path from 'node:path';
import { partytownVite } from '@builder.io/partytown/utils';
import { readFileSync } from 'node:fs';

/** `import x from './file?base64'` → the file's bytes as a base64 string, in dev and build (OG fonts + wasm). */
const base64Import = () => ({
	name: 'base64-import',
	enforce: 'pre',
	load(id) {
		if (!id.endsWith('?base64')) return null;
		const file = id.slice(0, -('?base64').length);
		return `export default ${JSON.stringify(readFileSync(file).toString('base64'))};`;
	}
});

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

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [
		base64Import(),
		// Uploads source maps only when SENTRY_AUTH_TOKEN is set (Vercel build).
		sentrySvelteKit({
			org: process.env.SENTRY_ORG,
			project: process.env.SENTRY_PROJECT,
			authToken: process.env.SENTRY_AUTH_TOKEN,
			autoUploadSourceMaps: Boolean(process.env.SENTRY_AUTH_TOKEN)
		}),

		sveltekit({
			extensions: ['.svelte', ...mdsvexConfig.extensions],
			// Consult https://github.com/sveltejs/svelte-preprocess
			// for more information about preprocessors
			preprocess: [
				preprocess({ postcss: true, preserve: ['ld+json', 'partytown'] }),
				globalComponents,
				mdsvex(mdsvexConfig)
			],
			adapter: adapter(),
			experimental: {},
			alias: {
				$components: "src/components",
				$images: "src/images",
				$utils: "src/lib/utils"
			},
			tracing: { server: true }
		}),

		partytownVite({
			// `dest` specifies where files are copied to in production
			dest: path.join(process.cwd(), 'static', '~partytown')
		})
	],
	resolve: {
		alias: {
			$components: path.resolve('./src/components'),
			$images: path.resolve('./src/images'),
			$utils: path.resolve('./src/lib/utils')
		}
	},
	optimizeDeps: {
		exclude: ['is-buffer']
	}
};

export default config;
