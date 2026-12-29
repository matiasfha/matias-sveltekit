import { defineEnvVars } from '@sveltejs/kit/env';

// Runtime env vars. All optional here, as in SvelteKit 2; the code checks the ones it needs (e.g. newsletterEnabled()).
export const variables = defineEnvVars({
	PUBLIC_SENTRY_DSN: { public: true, schema: (input) => input },
	DEV_BYPASS_AUTH: { schema: (input) => input },
	KIT_API_KEY: { schema: (input) => input },
	CLOUDINARY_CLOUD_NAME: { schema: (input) => input },
	CLOUDINARY_API_KEY: { schema: (input) => input },
	CLOUDINARY_API_SECRET: { schema: (input) => input },
	BETTER_AUTH_SECRET: { schema: (input) => input },
	ADMIN_EMAILS: { schema: (input) => input },
	BETTER_AUTH_URL: { schema: (input) => input },
	GITHUB_CLIENT_ID: { schema: (input) => input },
	GITHUB_CLIENT_SECRET: { schema: (input) => input },
	KIT_FORM_ID: { schema: (input) => input },
	/** Double opt-in Kit form for /skills signups; its incentive email carries the install steps. */
	KIT_SKILLS_FORM_ID: { schema: (input) => input },
	PUBLISH_TOKEN: { schema: (input) => input },
	UNSPLASH_ACCESS_KEY: { schema: (input) => input },
	DATABASE_URL: { schema: (input) => input },
	CAL_API_KEY: { schema: (input) => input },
	UMAMI_STATS_USERNAME: { schema: (input) => input },
	UMAMI_STATS_PASSWORD: { schema: (input) => input }
});
