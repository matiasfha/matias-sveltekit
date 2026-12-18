import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types.js';
import { dev } from '$app/environment';
import { isAdmin } from '$lib/server/auth.js';

function safeRedirect(target: string | null): string {
	return target && target.startsWith('/admin') && !target.startsWith('//') ? target : '/admin';
}

export const load: PageServerLoad = async ({ locals, url }) => {
	const redirectTo = safeRedirect(url.searchParams.get('redirectTo'));
	if (isAdmin(locals.user)) redirect(303, redirectTo);
	return {
		isDev: dev,
		redirectTo,
		denied: !!locals.user // signed in, but not an allowed admin
	};
};
