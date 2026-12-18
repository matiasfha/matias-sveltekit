import { env } from '$env/dynamic/private';

const KIT_API = 'https://api.kit.com/v4';

/** The newsletter UI stays hidden until Kit is configured, so the site can launch without it. */
export function newsletterEnabled() {
	return !!(env.KIT_API_KEY && env.KIT_FORM_ID);
}

export type SubscribeResult = { ok: true } | { ok: false; reason: 'config' | 'kit' };

/**
 * Creates (or updates) the subscriber and adds them to the newsletter form, which
 * triggers the form's confirmation email in Kit. `source` is stored as the referrer
 * so we can tell blog, scanner and consulting sign-ups apart.
 */
export async function subscribe(email: string, source: string): Promise<SubscribeResult> {
	const apiKey = env.KIT_API_KEY;
	const formId = env.KIT_FORM_ID;
	if (!apiKey || !formId) {
		console.error('Newsletter: KIT_API_KEY or KIT_FORM_ID is not set');
		return { ok: false, reason: 'config' };
	}

	const headers = { 'Content-Type': 'application/json', 'X-Kit-Api-Key': apiKey };
	const referrer = `https://matiashernandez.dev${source.startsWith('/') ? source : '/'}`;

	const created = await fetch(`${KIT_API}/subscribers`, {
		method: 'POST',
		headers,
		body: JSON.stringify({ email_address: email })
	});
	if (!created.ok) {
		console.error('Newsletter: Kit create subscriber failed', created.status, await created.text());
		return { ok: false, reason: 'kit' };
	}

	const added = await fetch(`${KIT_API}/forms/${formId}/subscribers`, {
		method: 'POST',
		headers,
		body: JSON.stringify({ email_address: email, referrer })
	});
	if (!added.ok) {
		console.error('Newsletter: Kit add to form failed', added.status, await added.text());
		return { ok: false, reason: 'kit' };
	}

	return { ok: true };
}

/**
 * Creates a draft broadcast in Kit from a post. Nothing is sent: you review and send it from Kit.
 * Returns the broadcast id.
 */
export async function createBroadcastDraft(input: {
	subject: string;
	previewText: string;
	html: string;
}): Promise<{ ok: true; id: string } | { ok: false; message: string }> {
	if (!env.KIT_API_KEY) return { ok: false, message: 'KIT_API_KEY is not set' };

	const res = await fetch(`${KIT_API}/broadcasts`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', 'X-Kit-Api-Key': env.KIT_API_KEY },
		body: JSON.stringify({
			subject: input.subject,
			preview_text: input.previewText,
			description: input.subject,
			content: input.html,
			public: false,
			send_at: null
		})
	});
	if (!res.ok) {
		const body = await res.text();
		console.error('Kit broadcast draft failed', res.status, body);
		return { ok: false, message: `Kit returned ${res.status}` };
	}
	const data = await res.json();
	return { ok: true, id: String(data?.broadcast?.id ?? '') };
}
