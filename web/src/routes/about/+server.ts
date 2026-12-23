import { redirect } from '@sveltejs/kit';

// The old "about" page, replaced by the Spanish /sobre-mi.
export const GET = () => redirect(301, '/sobre-mi');
