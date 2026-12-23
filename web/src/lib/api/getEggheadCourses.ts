// Past egghead courses, snapshotted from the retired Sanity CMS on 2026-12-23.
// The images still live on cdn.sanity.io.
import courses from '$lib/data/eggheadCourses.json';

export type Course = (typeof courses)[number];

export default async function getCourses(): Promise<Course[]> {
	return courses;
}
