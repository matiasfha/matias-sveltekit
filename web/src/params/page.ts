/** @type {import('@sveltejs/kit').ParamMatcher} */
export function match(param) {
	return /^about$/.test(param);
}
