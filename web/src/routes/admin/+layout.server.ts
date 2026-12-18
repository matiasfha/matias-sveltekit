import type { LayoutServerLoad } from './$types.js';

// Access control lives in hooks.server.ts so it also covers form actions and endpoints.
export const load: LayoutServerLoad = async ({ locals }) => {
	return { user: locals.user };
};
