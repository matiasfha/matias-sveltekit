import { redirect } from '@sveltejs/kit';

// Renamed to /cursos ("Cursos y talleres").
export const GET = () => redirect(301, '/cursos');
