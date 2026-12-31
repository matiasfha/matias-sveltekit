import * as Sentry from '@sentry/sveltekit';
import { dev } from '$app/env';
import { PUBLIC_SENTRY_DSN } from '$app/env/public';

Sentry.init({
	dsn: PUBLIC_SENTRY_DSN,
	enabled: Boolean(PUBLIC_SENTRY_DSN),
	// Every trace locally so a test shows up; 10% in production.
	tracesSampleRate: dev ? 1.0 : 0.1
});

export const capture = (error: unknown) => Sentry.captureException(error);
