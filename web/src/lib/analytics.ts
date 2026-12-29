import { BOOKING_URL, SCANNER_REPO_URL } from './site';

// Umami custom events (cookieless; script in app.html). No-op when the script is blocked or absent.
type Props = Record<string, string>;
declare global {
	interface Window {
		umami?: { track: (event: string, data?: Props) => void };
	}
}

export function track(event: string, props?: Props) {
	if (typeof window === 'undefined') return;
	window.umami?.track(event, props);
}

/** Goals by link: booking (issue 03 swaps in the real URL) and the scanner's GitHub repo. */
export function trackLinkClick(event: MouseEvent) {
	const link = (event.target as Element | null)?.closest?.('a[href]');
	if (!link) return;
	const href = link.getAttribute('href') ?? '';
	if (href === BOOKING_URL) track('Booking click', { page: location.pathname });
	else if (SCANNER_REPO_URL && href.startsWith(SCANNER_REPO_URL)) track('Scanner GitHub');
}
