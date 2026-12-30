import type { auth } from '#lib/server/auth.js';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: typeof auth.$Infer.Session.user | null;
			/** Language of the page, for <html lang>. Default: es. */
			lang?: string;
			session: typeof auth.$Infer.Session.session | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
