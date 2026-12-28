import { error } from '@sveltejs/kit';
import { PRODUCTS_LIVE, productBySlug } from '#lib/products.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const product = PRODUCTS_LIVE ? productBySlug(params.slug) : null;
	if (!product) error(404, 'No encontrado');
	return { product };
};
