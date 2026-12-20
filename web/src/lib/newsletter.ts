/** Kit tags, one per signup placement. Tags are created in Kit on first use. */
export const SIGNUP_TAGS = [
	'home',
	'post',
	'blog',
	'footer',
	'newsletter',
	'about',
	'scanner-waitlist',
	'product-waitlist'
] as const;
export type SignupTag = (typeof SIGNUP_TAGS)[number];

export function isSignupTag(value: unknown): value is SignupTag {
	return SIGNUP_TAGS.includes(value as SignupTag);
}
