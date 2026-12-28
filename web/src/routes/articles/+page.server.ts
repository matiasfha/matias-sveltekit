import type { PageServerLoad } from './$types';
import getArticles from '#lib/api/getAllExternalArticles.ts';

export const load: PageServerLoad = async () => {
	return { articles: await getArticles() };
};

export const config = {
	isr: {
		expiration: 60
	}
};
