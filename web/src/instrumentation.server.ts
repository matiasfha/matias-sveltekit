import * as Sentry from '@sentry/sveltekit';

const dsn = process.env.PUBLIC_SENTRY_DSN;

Sentry.init({
	dsn,
	enabled: Boolean(dsn),
	environment: process.env.VERCEL_ENV ?? 'development',
	tracesSampleRate: 0.1
});
