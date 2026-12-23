import { redirect } from '@sveltejs/kit';

// The old sponsorships page is retired; business enquiries go to /trabaja-conmigo.
export const GET = () => redirect(301, '/trabaja-conmigo');
