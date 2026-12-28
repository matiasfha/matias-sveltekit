import { error } from '@sveltejs/kit';
import { buildWeeklyDraft, checkKit, type ExtraShort } from '#lib/server/weeklyDigest.ts';
import { youtubeId } from '#lib/youtube.ts';
import type { RequestHandler } from './$types';

// Called weekly by .github/workflows/weekly-newsletter.yml (Bearer PUBLISH_TOKEN).
// Creates the week's email in Kit: a draft, or scheduled if the body has `sendAt`.
// ?dryRun=1 only reports what it would include.
// ?check=1 creates and deletes a test draft in Kit. Optional JSON body:
// { shorts: [{ title, url }], intro: 'paragraphs split by blank lines', sendAt: ISO time with zone }.
// Errors answer 500, not 502: Cloudflare replaces the body of a 502 and hides the reason.
export const POST: RequestHandler = async ({ url, request }) => {
	if (url.searchParams.get('check') === '1') {
		const check = await checkKit();
		return Response.json(check, { status: check.status === 'error' ? 500 : 200 });
	}
	const text = await request.text();
	let shorts: ExtraShort[] = [];
	let intro: string[] = [];
	let sendAt: string | null = null;
	if (text.trim()) {
		let body: { shorts?: unknown; intro?: unknown; sendAt?: unknown };
		try {
			body = JSON.parse(text);
		} catch {
			error(400, 'Body must be JSON');
		}
		const list = body?.shorts ?? [];
		const valid = (s: ExtraShort) => typeof s?.title === 'string' && !!s.title.trim() && typeof s?.url === 'string' && !!youtubeId(s.url);
		if (!Array.isArray(list) || !list.every(valid)) error(400, 'shorts must be a list of { title, url } with YouTube links');
		shorts = list;
		if (body?.intro) {
			if (typeof body.intro !== 'string' || body.intro.length > 2000) error(400, 'intro must be a text of up to 2000 characters');
			intro = body.intro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
		}
		if (body?.sendAt) {
			const raw = String(body.sendAt);
			const time = /(Z|[+-]\d\d:\d\d)$/.test(raw) ? Date.parse(raw) : NaN;
			const wait = time - Date.now();
			// At least 10 minutes, so there is time to stop it in Kit; at most two weeks, to catch typos.
			if (!(wait >= 10 * 60e3 && wait <= 14 * 864e5)) error(400, 'sendAt must be an ISO time with zone, 10 minutes to 14 days ahead');
			sendAt = new Date(time).toISOString();
		}
	}
	const result = await buildWeeklyDraft({ dryRun: url.searchParams.get('dryRun') === '1', shorts, intro, sendAt });
	return Response.json(result, { status: result.status === 'error' ? 500 : 200 });
};
