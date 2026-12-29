import type { RequestHandler } from './$types';
import { UMAMI_URL } from '#lib/server/analytics.ts';

/**
 * First-party endpoint for Umami events (script.js is rewritten in vercel.json; data-host-url="/mh").
 * Not a plain rewrite: Cloudflare sits in front of Vercel, so the connecting IP is Cloudflare's. The visitor's IP
 * goes in X-Client-IP (CLIENT_IP_HEADER on the Umami project) and the country in cf-ipcountry, which Umami reads
 * first. Only the headers Umami needs are forwarded, never cookies.
 */
export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		'User-Agent': request.headers.get('user-agent') ?? '',
		'X-Client-IP': request.headers.get('cf-connecting-ip') ?? getClientAddress()
	};
	for (const name of ['cf-ipcountry', 'cf-region-code', 'cf-ipcity', 'x-umami-cache']) {
		const value = request.headers.get(name);
		if (value) headers[name] = value;
	}

	try {
		const upstream = await fetch(`${UMAMI_URL}/api/send`, {
			method: 'POST',
			headers,
			body: await request.text(),
			signal: AbortSignal.timeout(5000)
		});
		return new Response(await upstream.text(), {
			status: upstream.status,
			headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' }
		});
	} catch {
		return new Response(null, { status: 502 });
	}
};
