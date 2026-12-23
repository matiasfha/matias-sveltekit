// Past egghead courses, snapshotted from the retired Sanity CMS on 2026-12-23.
// The images were copied to Cloudinary (folder sanity/).
import courses from '$lib/data/eggheadCourses.json';

export type Course = (typeof courses)[number];

export default async function getCourses(): Promise<Course[]> {
	return courses;
}
