import type { PageServerLoad } from './$types.js';
import { loadArticleList } from '$lib/server/articleList.js';

export const load: PageServerLoad = async () => loadArticleList('archivo');

export const config = {
	isr: {
		expiration: 60
	}
};
