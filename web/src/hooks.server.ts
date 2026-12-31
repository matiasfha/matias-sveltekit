import { error, redirect } from '@sveltejs/kit';
import { auth, isAdmin, adminEmails } from '#lib/server/auth.js';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import * as Sentry from '@sentry/sveltekit';
import { building, dev } from '$app/env';
import { DEV_BYPASS_AUTH } from '$app/env/private';
import { PUBLISH_API_PATHS, hasPublishToken } from '#lib/server/publishApi.ts';

const appHandle: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({
		headers: event.request.headers
	});

	event.locals.session = session?.session ?? null;
	event.locals.user = session?.user ?? null;

	// Local only: DEV_BYPASS_AUTH=true signs you in as the first ADMIN_EMAILS address.
	if (dev && !event.locals.user && DEV_BYPASS_AUTH === 'true' && adminEmails[0]) {
		const now = new Date();
		event.locals.user = {
			id: 'dev-admin',
			name: 'Matías Hernández (dev)',
			email: adminEmails[0],
			emailVerified: true,
			image: null,
			createdAt: now,
			updatedAt: now
		} as NonNullable<App.Locals['user']>;
	}

	// Guard the whole backoffice here (layout loads don't run for form actions or endpoints).
	const path = event.url.pathname;
	if (path === '/admin' || path.startsWith('/admin/')) {
		const isLogin = path === '/admin/login';
		// Agents publish with a bearer token (PUBLISH_TOKEN) instead of the GitHub login.
		const agent = PUBLISH_API_PATHS.includes(path) && hasPublishToken(event.request);
		if (!isLogin && !agent && !isAdmin(event.locals.user)) {
			if (event.request.method === 'GET') {
				redirect(303, `/admin/login?redirectTo=${encodeURIComponent(path)}`);
			}
			error(403, 'Forbidden');
		}
	}

	return svelteKitHandler({
		event,
		// Pages in English set locals.lang in their load; everything else is Spanish.
		resolve: (e) =>
			resolve(e, {
				transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.lang ?? 'es'),
				// Also the two fonts of the first screen (body text and titles), so they arrive with the CSS.
				preload: ({ type, path }) =>
					type === 'js' || type === 'css' || (type === 'font' && /poppins-latin-(400|900)-normal/.test(path))
			}),
		auth,
		building
	});
};

export const handle = sequence(Sentry.sentryHandle(), appHandle);
// Sentry only reports unknown errors; expected ones (404, 403, validation) are skipped.
export const handleError = Sentry.handleErrorWithSentry();
