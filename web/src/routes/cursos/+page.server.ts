import type { PageServerLoad } from './$types';
import getCourses from '#lib/api/getEggheadCourses.ts';

export const load: PageServerLoad = async () => {
	try {
		return { courses: await getCourses() };
	} catch (e) {
		console.error('Could not load courses:', e);
		return { courses: [] };
	}
};

export const config = { isr: { expiration: 3600 } };
