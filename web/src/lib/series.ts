// Series are a free-text field on posts; the hub URL is the slugified name.
export const seriesSlug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export const seriesHref = (name: string) => `/blog/serie/${seriesSlug(name)}`;

/** The series the home page and hero point to. Use this exact name in the post's "Serie" field. */
export const FEATURED_SERIES = 'IA para developers, más allá del chat';

export type SeriesPart = {
	slug: string;
	title: string;
	description: string | null;
	part: number | null;
	publishedAt: string | null;
	/** false = scheduled: shown with its date, not linked. */
	live: boolean;
};
