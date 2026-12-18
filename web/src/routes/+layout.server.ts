import type { LayoutServerLoad } from './$types';
import { newsletterEnabled } from '$lib/server/kit';

type Lang = 'es' | 'en';

// Spanish first: only fall back to English when the browser asks for English and not Spanish.
function detectLang(acceptLanguage: string | null): Lang {
	const accepted: string[] = acceptLanguage?.toLowerCase().match(/[a-z]{2}(?=[-;,]|$)/g) ?? [];
	return accepted.includes('en') && !accepted.includes('es') ? 'en' : 'es';
}

export const load: LayoutServerLoad = async ({ cookies, url, request }) => {
	let lang = cookies.get('lang') as Lang | undefined;
	if (lang !== 'es' && lang !== 'en') {
		lang = detectLang(request.headers.get('accept-language'));
		cookies.set('lang', lang, { path: '/', maxAge: 60 * 60 * 24 * 365 });
	}

	return {
		lang,
		pathname: url.pathname,
		newsletterEnabled: newsletterEnabled()
	};
};
