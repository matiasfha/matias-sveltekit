import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types.js';
import { renderMarkdown } from '#lib/server/renderMarkdown.js';

// Live preview for the editor: same renderer as the public article page. Admin-only (hooks.server.ts).
export const POST: RequestHandler = async ({ request }) => {
	const { content } = await request.json().catch(() => ({ content: null }));
	if (typeof content !== 'string') error(400, 'content is required');
	if (content.length > 500_000) error(413, 'Article too long');
	const { html } = await renderMarkdown(content);
	return Response.json({ html });
};
