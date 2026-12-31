import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/** Posts used to live at /blog/post/<slug>; search engines and old links still point there. */
export const GET: RequestHandler = ({ params, setHeaders }) => {
	setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=86400' });
	redirect(301, params.slug ? `/blog/${encodeURIComponent(params.slug)}` : '/blog');
};
