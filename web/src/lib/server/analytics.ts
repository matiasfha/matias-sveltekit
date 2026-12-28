import { PLAUSIBLE_API_KEY } from '$app/env/private';

const SITE_ID = 'matiashernandez.dev';
const TTL = 5 * 60 * 1000;

export type PostVisits = { visitors: number; pageviews: number };
/** null when PLAUSIBLE_API_KEY is not set or the Stats API fails. Keyed by post slug. */
export type PostVisitsBySlug = Record<string, PostVisits> | null;

let cache: { at: number; value: PostVisitsBySlug } | null = null;

/** Unique visitors and pageviews per /blog/{slug} over the last 30 days (Plausible Stats API v2). */
export async function postVisits(): Promise<PostVisitsBySlug> {
	const key = PLAUSIBLE_API_KEY;
	if (!key) return null;
	if (cache && Date.now() - cache.at < TTL) return cache.value;
	try {
		const res = await fetch('https://plausible.io/api/v2/query', {
			method: 'POST',
			headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				site_id: SITE_ID,
				metrics: ['visitors', 'pageviews'],
				date_range: '30d',
				dimensions: ['event:page'],
				filters: [['contains', 'event:page', ['/blog/']]],
				pagination: { limit: 10000 }
			})
		});
		if (!res.ok) {
			console.error('Plausible: stats query failed', res.status, await res.text());
			return null;
		}
		const value: Record<string, PostVisits> = {};
		for (const row of (await res.json()).results ?? []) {
			const slug = String(row.dimensions[0]).match(/^\/blog\/([^/?#]+)\/?$/)?.[1];
			if (!slug) continue;
			const prev = value[slug] ?? { visitors: 0, pageviews: 0 };
			value[slug] = { visitors: prev.visitors + row.metrics[0], pageviews: prev.pageviews + row.metrics[1] };
		}
		cache = { at: Date.now(), value };
		return value;
	} catch (e) {
		console.error('Plausible: stats query failed', e);
		return null;
	}
}
