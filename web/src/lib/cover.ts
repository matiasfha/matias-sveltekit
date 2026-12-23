/** Ask the image CDN for a sized WebP/AVIF instead of the original (Cloudinary and Unsplash originals can be several MB). */
export function coverSrc(url: string | null | undefined, width: number): string | null {
	if (!url) return null;
	// Untransformed Cloudinary URL (…/image/upload/v123/…): add size and format.
	if (/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/v\d+\//.test(url))
		return url.replace('/image/upload/', `/image/upload/f_auto,q_75,w_${width}/`);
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
