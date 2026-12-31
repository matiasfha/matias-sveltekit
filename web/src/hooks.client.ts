import type { HandleClientError } from '@sveltejs/kit/hooks';

// Sentry is over a third of the site's JavaScript, so it loads once the page is ready.
// Errors before that are kept and sent as soon as it arrives.
let sentry: Promise<typeof import('#lib/sentry.client.ts')> | undefined;
let ready = false;

function loadSentry() {
	return (sentry ??= import('#lib/sentry.client.ts').then((module) => {
		ready = true;
		return module;
	}));
}

const report = (error: unknown) => {
	// A blocked or failed download must not raise another error.
	loadSentry().then(({ capture }) => capture(error), () => {});
};

// Once loaded, Sentry listens to these two by itself.
addEventListener('error', (event) => {
	if (!ready && event.error) report(event.error);
});
addEventListener('unhandledrejection', (event) => {
	if (!ready) report(event.reason);
});

const whenIdle = () =>
	'requestIdleCallback' in window
		? requestIdleCallback(() => loadSentry().catch(() => {}), { timeout: 5000 })
		: setTimeout(() => loadSentry().catch(() => {}), 2000);
if (document.readyState === 'complete') whenIdle();
else addEventListener('load', whenIdle, { once: true });

// Expected errors (404, 403, validation) are skipped, as on the server.
export const handleError: HandleClientError = ({ kind, error }) => {
	if (kind !== 'unknown') return;
	console.error(error);
	report(error);
};
