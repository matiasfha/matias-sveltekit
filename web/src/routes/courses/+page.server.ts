import type { PageServerLoad } from './$types';
import getCourses from '$lib/api/getEggheadCourses';

export const load: PageServerLoad = async () => {
	try {
		return { courses: await getCourses() };
	} catch (e) {
		console.error('Could not load courses:', e);
		return { courses: [] };
	}
};
