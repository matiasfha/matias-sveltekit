import type { LayoutServerLoad } from './$types';
import { newsletterEnabled } from '#lib/server/kit.ts';

// No per-visitor data here: layout responses are cached and shared (ISR now, Workers Cache later).
export const load: LayoutServerLoad = async ({ url }) => {
	return {
		pathname: url.pathname,
		newsletterEnabled: newsletterEnabled()
	};
};
