import type { PageServerLoad } from './$types.js';
import { siteAnalytics, UMAMI_DASHBOARD_URL } from '#lib/server/analytics.ts';

export const load: PageServerLoad = async () => ({
	// Streamed: external APIs must not hold up the page.
	analytics: siteAnalytics(),
	umamiUrl: UMAMI_DASHBOARD_URL
});
