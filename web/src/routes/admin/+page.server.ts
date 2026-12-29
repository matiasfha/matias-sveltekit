import type { PageServerLoad } from './$types.js';
import { weeklyNumbers } from '#lib/server/metrics.ts';
import { siteAnalytics, UMAMI_DASHBOARD_URL } from '#lib/server/analytics.ts';

export const load: PageServerLoad = async () => ({
	// Streamed: external APIs must not hold up the page.
	numbers: weeklyNumbers(),
	analytics: siteAnalytics(),
	umamiUrl: UMAMI_DASHBOARD_URL
});
