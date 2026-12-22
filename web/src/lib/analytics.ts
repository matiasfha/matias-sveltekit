// Plausible custom events (cookieless; script in app.html). No-op when the script is blocked or absent.
type Props = Record<string, string>;
declare global {
	interface Window {
		plausible?: (event: string, options?: { props?: Props }) => void;
	}
}

export function track(event: string, props?: Props) {
	if (typeof window === 'undefined') return;
	window.plausible?.(event, props ? { props } : undefined);
}
