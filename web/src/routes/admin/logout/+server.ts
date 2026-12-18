import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types.js';
import { auth } from '$lib/server/auth.js';

export const POST: RequestHandler = async ({ request, cookies }) => {
	// Revoke the session server-side, not just the cookie.
	await auth.api.signOut({ headers: request.headers }).catch(() => {});
	cookies.delete('better-auth.session_token', { path: '/' });
	redirect(303, '/admin/login');
};
