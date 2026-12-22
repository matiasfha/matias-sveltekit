import * as Sentry from '@sentry/sveltekit';

const dsn = process.env.PUBLIC_SENTRY_DSN;
const environment = process.env.VERCEL_ENV ?? 'development';

Sentry.init({
	dsn,
	enabled: Boolean(dsn),
	environment,
	// Every trace locally so a test shows up; 10% on Vercel.
	tracesSampleRate: environment === 'development' ? 1.0 : 0.1
});
