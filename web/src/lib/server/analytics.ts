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

export const UMAMI_DASHBOARD_URL = `${UMAMI_URL}/websites/${WEBSITE_ID}`;

type Metric = { x: string; y: number };
type Summary = { pageviews: number; visitors: number; visits: number; bounces: number; totaltime: number };

export type SiteAnalytics = {
	days: number;
	active: number | null;
	summary: Summary & { previous: Summary | null };
	daily: { date: string; pageviews: number; visitors: number }[];
	pages: Metric[];
	entries: Metric[];
	referrers: Metric[];
	countries: Metric[];
	devices: Metric[];
	browsers: Metric[];
	events: Metric[];
	signupTags: Metric[];
} | null;

let siteCache: { at: number; value: SiteAnalytics } | null = null;

/** YYYY-MM-DD in Chile, matching the series Umami returns with timezone=America/Santiago. */
const chileDate = (ms: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(ms);
const num = (v: unknown) => Number(v ?? 0) || 0;
const toSummary = (s: Record<string, unknown> | undefined): Summary => ({
	pageviews: num(s?.pageviews),
	visitors: num(s?.visitors),
	visits: num(s?.visits),
	bounces: num(s?.bounces),
	totaltime: num(s?.totaltime)
});

async function getJson(path: string): Promise<any> {
	const res = await api(path);
	if (!res?.ok) throw new Error(`Umami ${path.split('?')[0]}: ${res?.status ?? 'no auth'}`);
	return res.json();
}

/** Everything the /admin analytics panel shows, for the last `days` days. Cached for 5 minutes. */
export async function siteAnalytics(days = 30): Promise<SiteAnalytics> {
	if (!UMAMI_STATS_USERNAME || !UMAMI_STATS_PASSWORD) return null;
	if (siteCache && Date.now() - siteCache.at < TTL) return siteCache.value;
	const endAt = Date.now();
	const range = `startAt=${endAt - days * DAY}&endAt=${endAt}`;
	const base = `/api/websites/${WEBSITE_ID}`;
	const metric = (type: string, limit = 10) =>
		getJson(`${base}/metrics?type=${type}&${range}&limit=${limit}`).then((rows: any[]) =>
			rows.map((r) => ({ x: String(r.x || '(directo)'), y: num(r.y) }))
		);
	try {
		const [stats, active, series, pages, entries, referrers, countries, devices, browsers, events, tags] =
			await Promise.all([
				getJson(`${base}/stats?${range}&compare=prev`),
				getJson(`${base}/active`).catch(() => null),
				getJson(`${base}/pageviews?${range}&unit=day&timezone=America/Santiago`),
				metric('path'),
				metric('entry'),
				metric('referrer'),
				metric('country'),
				metric('device', 5),
				metric('browser', 5),
				metric('event'),
				getJson(`${base}/event-data/values?${range}&eventName=Signup&propertyName=tag`).catch(() => [])
			]);
		const pageviewsByDay = new Map<string, number>(
			(series.pageviews ?? []).map((r: any) => [String(r.x).slice(0, 10), num(r.y)])
		);
		const visitorsByDay = new Map<string, number>(
			(series.sessions ?? []).map((r: any) => [String(r.x).slice(0, 10), num(r.y)])
		);
		const value: SiteAnalytics = {
			days,
			active: active == null ? null : num(typeof active === 'object' ? (active.visitors ?? active.x) : active),
			summary: { ...toSummary(stats), previous: stats.comparison ? toSummary(stats.comparison) : null },
			daily: Array.from({ length: days }, (_, i) => {
				const date = chileDate(endAt - (days - 1 - i) * DAY);
				return { date, pageviews: pageviewsByDay.get(date) ?? 0, visitors: visitorsByDay.get(date) ?? 0 };
			}),
			pages,
			entries,
			referrers,
			countries,
			devices,
			browsers,
			events,
			signupTags: (tags as any[]).map((r) => ({ x: String(r.value), y: num(r.total) }))
		};
		siteCache = { at: Date.now(), value };
		return value;
	} catch (e) {
		console.error('Umami: analytics query failed', e);
		return null;
	}
}
