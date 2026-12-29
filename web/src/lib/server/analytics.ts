import { UMAMI_STATS_USERNAME, UMAMI_STATS_PASSWORD } from '$app/env/private';

/** Self-hosted Umami (fork matiasfha/umami, Vercel project matias-umami). */
export const UMAMI_URL = 'https://matias-umami.vercel.app';
const WEBSITE_ID = '0c0a4080-8f18-40aa-8f6d-9007108c7b83';
const TTL = 5 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;

export type PostVisits = { visitors: number; pageviews: number };
/** null when the Umami stats user is not configured or the API fails. Keyed by post slug. */
export type PostVisitsBySlug = Record<string, PostVisits> | null;

let cache: { at: number; value: PostVisitsBySlug } | null = null;
let token: string | null = null;

/** Logs in as the view-only stats user (team-view-only on the site's team). */
async function login(): Promise<string | null> {
	const res = await fetch(`${UMAMI_URL}/api/auth/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ username: UMAMI_STATS_USERNAME, password: UMAMI_STATS_PASSWORD })
	});
	token = res.ok ? ((await res.json()).token ?? null) : null;
	return token;
}

async function api(path: string): Promise<Response | null> {
	for (let attempt = 0; attempt < 2; attempt++) {
		const t = attempt === 0 && token ? token : await login();
		if (!t) return null;
		const res = await fetch(`${UMAMI_URL}${path}`, { headers: { Authorization: `Bearer ${t}` } });
		if (res.status !== 401) return res;
		token = null;
	}
	return null;
}

/** Unique visitors and pageviews per /blog/{slug} over the last 30 days. */
export async function postVisits(): Promise<PostVisitsBySlug> {
	if (!UMAMI_STATS_USERNAME || !UMAMI_STATS_PASSWORD) return null;
	if (cache && Date.now() - cache.at < TTL) return cache.value;
	try {
		const endAt = Date.now();
		const res = await api(
			`/api/websites/${WEBSITE_ID}/metrics/expanded?type=path&startAt=${endAt - 30 * DAY}&endAt=${endAt}&limit=1000&search=/blog/`
		);
		if (!res?.ok) {
			console.error('Umami: stats query failed', res?.status, res && (await res.text()));
			return null;
		}
		const value: Record<string, PostVisits> = {};
		for (const row of await res.json()) {
			const slug = String(row.name).match(/^\/blog\/([^/?#]+)\/?$/)?.[1];
			if (!slug) continue;
			const prev = value[slug] ?? { visitors: 0, pageviews: 0 };
			value[slug] = {
				visitors: prev.visitors + Number(row.visitors ?? 0),
				pageviews: prev.pageviews + Number(row.pageviews ?? 0)
			};
		}
		cache = { at: Date.now(), value };
		return value;
	} catch (e) {
		console.error('Umami: stats query failed', e);
		return null;
	}
}
