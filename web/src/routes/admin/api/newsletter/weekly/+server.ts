import { error, json } from '@sveltejs/kit';
import { buildWeeklyDraft, checkKit, type ExtraShort } from '$lib/server/weeklyDigest';
import { youtubeId } from '$lib/youtube';
import type { RequestHandler } from './$types';

// Called weekly by .github/workflows/weekly-newsletter.yml (Bearer PUBLISH_TOKEN).
// Creates a Kit draft from the week's posts; never sends. ?dryRun=1 only reports what it would include.
// ?check=1 creates and deletes a test draft in Kit. Optional JSON body: { shorts: [{ title, url }] }.
// Errors answer 500, not 502: Cloudflare replaces the body of a 502 and hides the reason.
export const POST: RequestHandler = async ({ url, request }) => {
	if (url.searchParams.get('check') === '1') {
		const check = await checkKit();
		return json(check, { status: check.status === 'error' ? 500 : 200 });
	}
	const text = await request.text();
	let shorts: ExtraShort[] = [];
	if (text.trim()) {
		let body: { shorts?: unknown };
		try {
			body = JSON.parse(text);
		} catch {
			error(400, 'Body must be JSON');
		}
		const list = body?.shorts ?? [];
		const valid = (s: ExtraShort) => typeof s?.title === 'string' && !!s.title.trim() && typeof s?.url === 'string' && !!youtubeId(s.url);
		if (!Array.isArray(list) || !list.every(valid)) error(400, 'shorts must be a list of { title, url } with YouTube links');
		shorts = list;
	}
	const result = await buildWeeklyDraft({ dryRun: url.searchParams.get('dryRun') === '1', shorts });
	return json(result, { status: result.status === 'error' ? 500 : 200 });
};
