import { sveltekit } from '@sveltejs/kit/vite';
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import path from 'node:path';
import { partytownVite } from '@builder.io/partytown/utils';

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [
		// Uploads source maps only when SENTRY_AUTH_TOKEN is set (Vercel build).
		sentrySvelteKit({
			sourceMapsUploadOptions: {
				org: process.env.SENTRY_ORG,
				project: process.env.SENTRY_PROJECT,
				authToken: process.env.SENTRY_AUTH_TOKEN
			},
			autoUploadSourceMaps: Boolean(process.env.SENTRY_AUTH_TOKEN)
		}),
		sveltekit(),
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
