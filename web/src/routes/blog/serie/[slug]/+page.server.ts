import { error } from '@sveltejs/kit';
import { loadSeries } from '#lib/server/series.ts';
import { FEATURED_SERIES, seriesSlug } from '#lib/series.ts';
import type { PageServerLoad } from './$types';

export const config = { isr: { expiration: 300 } };

export const load: PageServerLoad = async ({ params }) => {
	const series = await loadSeries(params.slug);
	// The featured series has a hub from day one, even before its first post is scheduled.
	if (!series && params.slug === seriesSlug(FEATURED_SERIES)) return { name: FEATURED_SERIES, parts: [] };
	if (!series) error(404, 'Serie no encontrada');
	return series;
};
