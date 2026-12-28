import { KIT_API_KEY, KIT_FORM_ID } from '$app/env/private';
import type { SignupTag } from '#lib/newsletter.ts';

const KIT_API = 'https://api.kit.com/v4';

/** The newsletter UI stays hidden until Kit is configured, so the site can launch without it. */
export function newsletterEnabled() {
	return !!(KIT_API_KEY && KIT_FORM_ID);
}

const tagIds = new Map<string, number>();

/** Finds the Kit tag by name, creating it if missing. Cached per server instance. */
async function tagId(name: string, headers: Record<string, string>): Promise<number | null> {
	const cached = tagIds.get(name);
	if (cached) return cached;
	let cursor: string | null = null;
	do {
		const url = `${KIT_API}/tags?per_page=1000${cursor ? `&after=${cursor}` : ''}`;
		const res = await fetch(url, { headers });
		if (!res.ok) return null;
		const data = await res.json();
		for (const t of data.tags ?? []) tagIds.set(t.name, t.id);
		cursor = data.pagination?.has_next_page ? data.pagination.end_cursor : null;
	} while (cursor && !tagIds.has(name));
	if (tagIds.has(name)) return tagIds.get(name)!;

	const created = await fetch(`${KIT_API}/tags`, { method: 'POST', headers, body: JSON.stringify({ name }) });
	if (!created.ok) return null;
	const id = (await created.json())?.tag?.id;
	if (id) tagIds.set(name, id);
	return id ?? null;
}

export type SubscribeResult = { ok: true } | { ok: false; reason: 'config' | 'kit' };

/**
 * Creates (or updates) the subscriber as active (single opt-in: the API skips the form's
 * confirmation email) and adds them to the newsletter form. `source` is stored as the referrer
 * so we can tell blog, scanner and consulting sign-ups apart.
 */
export async function subscribe(email: string, source: string, tag: SignupTag): Promise<SubscribeResult> {
	const apiKey = KIT_API_KEY;
	const formId = KIT_FORM_ID;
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

	// The signup already worked; a missing tag only costs us the placement stat.
	const id = await tagId(tag, headers);
	const tagged = id
		? await fetch(`${KIT_API}/tags/${id}/subscribers`, {
				method: 'POST',
				headers,
				body: JSON.stringify({ email_address: email })
			})
		: null;
	if (!tagged?.ok) console.error('Newsletter: Kit tag failed', tag, tagged?.status);

	return { ok: true };
}

/**
 * Creates a broadcast in Kit. Without `sendAt` it stays a draft and nothing is sent.
 * With `sendAt` (ISO time) Kit sends it to every subscriber at that time.
 * Returns the broadcast id.
 */
export async function createBroadcastDraft(input: {
		subject: string;
		previewText: string;
		html: string;
		sendAt?: string | null
	 }
): Promise<{ ok: true; id: string } | { ok: false; message: string }> {
	if (!KIT_API_KEY) return { ok: false, message: 'KIT_API_KEY is not set' };

	const res = await fetch(`${KIT_API}/broadcasts`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'X-Kit-Api-Key': KIT_API_KEY
		},

		body: JSON.stringify({
			subject: input.subject,
			preview_text: input.previewText,
			description: input.subject,
			content: input.html,
			public: false,
			send_at: input.sendAt ?? null
		})
	});
	if (!res.ok) {
		const body = await res.text();
		console.error('Kit broadcast draft failed', res.status, body);
		return { ok: false, message: `Kit returned ${res.status}: ${kitErrors(body)}` };
	}
	const data = await res.json();
	return { ok: true, id: String(data?.broadcast?.id ?? '') };
}

/** Kit answers `{ "errors": ["…"] }`; anything else is cut short. */
function kitErrors(body: string): string {
	try {
		const { errors } = JSON.parse(body);
		if (Array.isArray(errors)) return errors.join('; ');
	} catch {
		// not JSON
	}
	return body.slice(0, 200) || 'no details';
}

/** Deletes a draft broadcast. Kit refuses if it was already sent. */
export async function deleteBroadcastDraft(id: string): Promise<boolean> {
	if (!KIT_API_KEY || !(/^\d+$/).test(id)) return false;

	const res = await fetch(`${KIT_API}/broadcasts/${id}`, { method: 'DELETE', headers: { 'X-Kit-Api-Key': KIT_API_KEY } });

	return res.ok;
}
