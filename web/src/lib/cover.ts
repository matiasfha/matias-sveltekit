/** Ask the image CDN for a sized WebP/AVIF instead of the original (the old Sanity CDN images and Unsplash originals are several MB). */
export function coverSrc(url: string | null | undefined, width: number): string | null {
	if (!url) return null;
	if (url.includes('cdn.sanity.io') && !url.includes('?')) return `${url}?w=${width}&auto=format&q=75`;
	if (url.startsWith('https://images.unsplash.com/')) {
		const u = new URL(url);
		u.searchParams.set('w', String(width));
		u.searchParams.set('auto', 'format');
		u.searchParams.set('fit', 'crop');
		u.searchParams.set('q', '75');
		return u.toString();
	}
	return url;
}
