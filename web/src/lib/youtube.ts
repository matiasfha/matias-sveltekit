/** Extracts the video id from any common YouTube URL (watch, youtu.be, shorts, embed) or a bare id. */
export function youtubeId(input: string | null | undefined): string | null {
	if (!input) return null;
	const value = input.trim();
	if (/^[\w-]{11}$/.test(value)) return value;
	try {
		const url = new URL(value);
		if (url.hostname.endsWith('youtu.be')) return url.pathname.slice(1, 12) || null;
		if (url.hostname.includes('youtube')) {
			const v = url.searchParams.get('v');
			if (v) return v;
			const match = url.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/);
			return match?.[1] ?? null;
		}
	} catch {
		// not a URL
	}
	return null;
}
