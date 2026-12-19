import type { PageServerLoad } from './$types.js';
import { loadArticleList, countArchived } from '$lib/server/articleList.js';

export const load: PageServerLoad = async () => {
	const [list, archivedCount] = await Promise.all([loadArticleList('actual'), countArchived()]);
	return { ...list, archivedCount };
};

export const config = {
	isr: {
		expiration: 60
	}
};
