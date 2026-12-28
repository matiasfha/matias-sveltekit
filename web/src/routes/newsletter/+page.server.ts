import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { subscribe, newsletterEnabled } from '#lib/server/kit.ts';
import { isSignupTag } from '#lib/newsletter.ts';

export const load: PageServerLoad = () => {
	if (!newsletterEnabled()) error(404, 'Not found');
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const actions: Actions = {
	subscribe: async ({ request }) => {
		if (!newsletterEnabled()) error(404, 'Not found');
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim().toLowerCase();
		const source = String(form.get('source') ?? '/newsletter');
		const rawTag = form.get('tag');
		const tag = isSignupTag(rawTag) ? rawTag : 'newsletter';

		// Honeypot: real people never fill this field.
		if (form.get('website')) return { success: true, email };

		if (!EMAIL.test(email)) {
			return fail(400, { email, error: 'Revisa tu correo, parece que no es válido.' });
		}

		const result = await subscribe(email, source, tag);
		if (!result.ok) {
			return fail(502, {
				email,
				error: 'No pudimos registrarte ahora. Intenta de nuevo en unos minutos.'
			});
		}
		return { success: true, email };
	}
};
