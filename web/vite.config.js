import preprocess from 'svelte-preprocess';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import path from 'node:path';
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

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [
		base64Import(),
		// Uploads source maps only when SENTRY_AUTH_TOKEN is set (Vercel build).
		sentrySvelteKit({
			org: process.env.SENTRY_ORG,
			project: process.env.SENTRY_PROJECT,
			authToken: process.env.SENTRY_AUTH_TOKEN,
			autoUploadSourceMaps: Boolean(process.env.SENTRY_AUTH_TOKEN),
			// Wrapping the browser's load functions would pull the SDK into the first bundle (see hooks.client.ts).
			autoInstrument: { load: false, serverLoad: true }
		}),

		sveltekit({
			// Consult https://github.com/sveltejs/svelte-preprocess
			// for more information about preprocessors
			preprocess: preprocess({ postcss: true, preserve: ['ld+json'] }),
			adapter: adapter(),
			experimental: {},
			alias: {
				$components: 'src/components',
				$utils: 'src/lib/utils'
			},
			tracing: { server: true }
		})
	],
	resolve: {
		alias: {
			$components: path.resolve('./src/components'),
			$utils: path.resolve('./src/lib/utils')
		}
	}
};

export default config;
