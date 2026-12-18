import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types.js';

export const load: LayoutServerLoad = async ({ url }) => {
	const slug = url.pathname.replace(/^\/blog\/post\/?/, '').replace(/\/$/, '');
	if (slug) {
		throw redirect(301, `/blog/${slug}`);
	}
	throw redirect(301, '/blog');
};
