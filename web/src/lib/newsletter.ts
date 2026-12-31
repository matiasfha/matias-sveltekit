/** Kit tags, one per signup placement. Tags are created in Kit on first use. */
export const SIGNUP_TAGS = [
	'home',
	'post',
	'post-inline',
	'post-en',
	'blog',
	'footer',
	'newsletter',
	'about',
	'series',
	'links',
	'skills',
	'scanner-waitlist',
	'kit-waitlist',
	'workshop-waitlist',
	'course-waitlist',
	'cohort-waitlist'
] as const;
export type SignupTag = (typeof SIGNUP_TAGS)[number];

export function isSignupTag(value: unknown): value is SignupTag {
	return SIGNUP_TAGS.includes(value as SignupTag);
}
