import { UNSPLASH_ACCESS_KEY } from '$app/env/private';

// Unsplash API (https://unsplash.com/documentation). Its guidelines: hotlink images.unsplash.com,
// call the photo's download_location when it is used, and credit the photographer with UTM links.
const API = 'https://api.unsplash.com';
const UTM = 'utm_source=matiashernandez_dev&utm_medium=referral';

type ApiPhoto = {
	id: string;
	width: number;
	height: number;
	description: string | null;
	alt_description: string | null;
	urls: { raw: string; small: string };
	links: { html: string; download_location: string };
	user: { name: string; links: { html: string } };
};

export type CoverCandidate = {
	id: string;
	description: string;
	width: number;
	height: number;
	preview: string;
	photographer: string;
	photoUrl: string;
};

async function call<T>(path: string): Promise<{ data: T } | { message: string }> {
	if (!UNSPLASH_ACCESS_KEY) return { message: 'UNSPLASH_ACCESS_KEY is not set' };
	const res = await fetch(`${API}${path}`, {
		headers: {
			Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
			'Accept-Version': 'v1'
		}
	});

	if (!res.ok) return {
		message: `Unsplash ${res.status}: ${(await res.text()).slice(0, 200)}`
	};

	return { data: await res.json() as T };
}

const withUtm = (url: string) => `${url}${url.includes('?') ? '&' : '?'}${UTM}`;

export async function searchCovers(query: string, perPage = 12) {
	const q = new URLSearchParams({ query, per_page: String(Math.min(Math.max(perPage, 1), 30)), orientation: 'landscape', content_filter: 'high' });
	const r = await call<{ results: ApiPhoto[] }>(`/search/photos?${q}`);
	if ('message' in r) return { ok: false as const, message: r.message };
	const photos: CoverCandidate[] = r.data.results.map((p) => ({
		id: p.id,
		description: p.alt_description || p.description || '',
		width: p.width,
		height: p.height,
		preview: p.urls.small,
		photographer: p.user.name,
		photoUrl: p.links.html
	}));
	return { ok: true as const, photos };
}

/** Resolves a photo into the article's cover fields, and registers the use with Unsplash. */
export async function coverFromPhoto(id: string) {
	const r = await call<ApiPhoto>(`/photos/${encodeURIComponent(id)}`);
	if ('message' in r) return { ok: false as const, message: r.message };
	const p = r.data;
	// Required by the API guidelines when a photo is used; failure here shouldn't block the cover.
	await call(`${new URL(p.links.download_location).pathname}${new URL(p.links.download_location).search}`).catch(() => {});
	return {
		ok: true as const,
		fields: {
			banner: p.urls.raw,
			bannerCredit: `${p.user.name} en Unsplash`,
			bannerCreditUrl: withUtm(p.links.html)
		}
	};
}
