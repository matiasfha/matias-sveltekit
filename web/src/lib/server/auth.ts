import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { APIError } from 'better-auth/api';

import {
	BETTER_AUTH_SECRET,
	ADMIN_EMAILS,
	BETTER_AUTH_URL,
	GITHUB_CLIENT_ID,
	GITHUB_CLIENT_SECRET
} from '$app/env/private';

import { building, dev } from '$app/env';
import { db } from './db/index.js';
import * as schema from './db/schema.js';

const isProd = !dev;

if (isProd && !building && !BETTER_AUTH_SECRET) {
	throw new Error('BETTER_AUTH_SECRET must be set in production');
}

/** Emails allowed into the backoffice (comma separated in ADMIN_EMAILS). */
export const adminEmails = (ADMIN_EMAILS ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);

export function isAdmin(user: { email?: string | null } | null | undefined): boolean {
	return !!user?.email && adminEmails.includes(user.email.toLowerCase());
}

export const auth = betterAuth({
	secret: BETTER_AUTH_SECRET || 'dev-only-secret-not-for-production-0000000000',
	baseURL: BETTER_AUTH_URL || 'http://localhost:5173',
	database: drizzleAdapter(db, {
		provider: 'pg',
		schema: {
			user: schema.user,
			session: schema.session,
			account: schema.account,
			verification: schema.verification
		}
	}),
	// GitHub only: no public sign-up form, and only allow-listed emails can create an account.
	socialProviders: {
		github: {
			clientId: GITHUB_CLIENT_ID || '',
			clientSecret: GITHUB_CLIENT_SECRET || ''
		}
	},
	databaseHooks: {
		user: {
			create: {
				before: async (user) => {
					if (!isAdmin(user)) {
						throw new APIError('FORBIDDEN', { message: 'This account is not allowed.' });
					}
					return { data: { ...user, role: 'admin' } };
				}
			}
		}
	}
});
