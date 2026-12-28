import { KIT_API_KEY, CAL_API_KEY } from '$app/env/private';
import { SIGNUP_TAGS } from '#lib/newsletter.ts';

/** Public repos whose stars count as "scanner installs or GitHub stars" in the weekly review. */
const REPOS = ['matiasfha/skills'];
const KIT_API = 'https://api.kit.com/v4';
const DAY = 24 * 60 * 60 * 1000;
const TTL = 5 * 60 * 1000;

export type WeeklyNumbers = {
	subscribers: { total: number; last7: number; byTag: { tag: string; count: number }[] } | null;
	stars: { repo: string; stars: number }[];
	bookings: { last7: number; last30: number } | null;
	fetchedAt: string;
};

let cache: { at: number; value: WeeklyNumbers } | null = null;

async function kitCount(path: string, key: string): Promise<number | null> {
	const sep = path.includes('?') ? '&' : '?';
	const res = await fetch(`${KIT_API}${path}${sep}include_total_count=true&per_page=1`, {
		headers: { 'X-Kit-Api-Key': key }
	});
	if (!res.ok) return null;
	return (await res.json())?.pagination?.total_count ?? null;
}

async function subscribers(): Promise<WeeklyNumbers['subscribers']> {
	const key = KIT_API_KEY;
	if (!key) return null;
	const since = new Date(Date.now() - 7 * DAY).toISOString();
	const tagsRes = await fetch(`${KIT_API}/tags?per_page=1000`, { headers: { 'X-Kit-Api-Key': key } });
	const tags: { id: number; name: string }[] = tagsRes.ok ? ((await tagsRes.json()).tags ?? []) : [];
	const signupTags = tags.filter((t) => (SIGNUP_TAGS as readonly string[]).includes(t.name));
	const [total, last7, ...counts] = await Promise.all([
		kitCount('/subscribers', key),
		kitCount(`/subscribers?created_after=${since}`, key),
		...signupTags.map((t) => kitCount(`/tags/${t.id}/subscribers`, key))
	]);
	if (total == null) return null;
	return {
		total,
		last7: last7 ?? 0,
		byTag: signupTags
			.map((t, i) => ({ tag: t.name, count: counts[i] ?? 0 }))
			.sort((a, b) => b.count - a.count)
	};
}

async function stars(): Promise<WeeklyNumbers['stars']> {
	const results = await Promise.all(
		REPOS.map(async (repo) => {
			const res = await fetch(`https://api.github.com/repos/${repo}`, {
				headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'matiashernandez.dev-admin' }
			});
			return res.ok ? { repo, stars: (await res.json()).stargazers_count as number } : null;
		})
	);
	return results.filter((r) => r !== null);
}

async function bookingsSince(days: number, key: string): Promise<number | null> {
	const after = new Date(Date.now() - days * DAY).toISOString();
	const res = await fetch(`https://api.cal.com/v2/bookings?afterCreatedAt=${after}&take=100`, {
		headers: { Authorization: `Bearer ${key}`, 'cal-api-version': '2024-08-13' }
	});
	if (!res.ok) return null;
	const body = await res.json();
	return body?.pagination?.totalItems ?? body?.data?.length ?? null;
}

async function bookings(): Promise<WeeklyNumbers['bookings']> {
	const key = CAL_API_KEY;
	if (!key) return null;
	const [last7, last30] = await Promise.all([bookingsSince(7, key), bookingsSince(30, key)]);
	return last7 == null || last30 == null ? null : { last7, last30 };
}

/** The three numbers from the business plan, reviewed every Friday. Cached for 5 minutes. */
export async function weeklyNumbers(): Promise<WeeklyNumbers> {
	if (cache && Date.now() - cache.at < TTL) return cache.value;
	const settle = <T>(p: Promise<T>, fallback: T) => p.catch(() => fallback);
	const [s, st, b] = await Promise.all([settle(subscribers(), null), settle(stars(), []), settle(bookings(), null)]);
	const value = { subscribers: s, stars: st, bookings: b, fetchedAt: new Date().toISOString() };
	cache = { at: Date.now(), value };
	return value;
}
