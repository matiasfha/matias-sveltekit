import type { RequestHandler } from './$types';

const PLAUSIBLE_EVENT_URL = 'https://plausible.io/api/event';

/**
 * First-party endpoint for Plausible events (script.js is rewritten in vercel.json).
 * Not a plain rewrite: Cloudflare sits in front of Vercel, so the connecting IP is Cloudflare's, and
 * Plausible drops events that carry a data-center IP. Only the headers Plausible needs are forwarded, never cookies.
 */
export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		'User-Agent': request.headers.get('user-agent') ?? '',
		'X-Forwarded-For': request.headers.get('cf-connecting-ip') ?? getClientAddress()
	};
	// Plausible answers with the IP it would count, and records nothing. Used to check the proxy.
	if (request.headers.get('x-debug-request') === 'true') headers['X-Debug-Request'] = 'true';

	try {
		const upstream = await fetch(PLAUSIBLE_EVENT_URL, {
			method: 'POST',
			headers,
			body: await request.text(),
			signal: AbortSignal.timeout(5000)
		});
		const dropped = upstream.headers.get('x-plausible-dropped');
		return new Response(await upstream.text(), {
			status: upstream.status,
			headers: {
				'Cache-Control': 'no-store',
				'Content-Type': 'text/plain; charset=utf-8',
				...(dropped ? { 'x-plausible-dropped': dropped } : {})
			}
		});
	} catch {
		return new Response(null, { status: 502 });
	}
};
