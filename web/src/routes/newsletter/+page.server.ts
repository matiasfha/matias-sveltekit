import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { subscribe } from '$lib/server/kit';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const actions: Actions = {
	subscribe: async ({ request }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim().toLowerCase();
		const source = String(form.get('source') ?? '/newsletter');

		// Honeypot: real people never fill this field.
		if (form.get('website')) return { success: true, email };

		if (!EMAIL.test(email)) {
			return fail(400, { email, error: 'Revisa tu correo, parece que no es válido.' });
		}

		const result = await subscribe(email, source);
		if (!result.ok) {
			return fail(502, {
				email,
				error: 'No pudimos registrarte ahora. Intenta de nuevo en unos minutos.'
			});
		}
		return { success: true, email };
	}
};
