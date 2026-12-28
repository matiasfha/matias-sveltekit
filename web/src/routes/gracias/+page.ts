import { error } from '@sveltejs/kit';
import { PRODUCTS_LIVE } from '#lib/products.ts';

export const load = () => {
	if (!PRODUCTS_LIVE) error(404, 'No encontrado');
};
