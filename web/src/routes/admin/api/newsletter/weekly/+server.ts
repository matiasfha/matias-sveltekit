import { json } from '@sveltejs/kit';
import { buildWeeklyDraft } from '$lib/server/weeklyDigest';
import type { RequestHandler } from './$types';

// Called weekly by .github/workflows/weekly-newsletter.yml (Bearer PUBLISH_TOKEN).
// Creates a Kit draft from the week's posts; never sends. ?dryRun=1 only reports what it would include.
export const POST: RequestHandler = async ({ url }) => {
	const result = await buildWeeklyDraft({ dryRun: url.searchParams.get('dryRun') === '1' });
	return json(result, { status: result.status === 'error' ? 502 : 200 });
};
