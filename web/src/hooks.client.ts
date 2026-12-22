import * as Sentry from '@sentry/sveltekit';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/public';

Sentry.init({
	dsn: env.PUBLIC_SENTRY_DSN,
	enabled: Boolean(env.PUBLIC_SENTRY_DSN),
	// Every trace locally so a test shows up; 10% in production.
	tracesSampleRate: dev ? 1.0 : 0.1
});

export const handleError = Sentry.handleErrorWithSentry();
