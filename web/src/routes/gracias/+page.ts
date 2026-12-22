import { error } from '@sveltejs/kit';
import { PRODUCTS_LIVE } from '$lib/products';

export const load = () => {
	if (!PRODUCTS_LIVE) error(404, 'No encontrado');
};
