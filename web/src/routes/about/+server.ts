import { redirect } from '@sveltejs/kit';

// The old Sanity "about" page, replaced by the Spanish /sobre-mi.
export const GET = () => redirect(301, '/sobre-mi');
