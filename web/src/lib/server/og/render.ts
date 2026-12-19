// Per-post Open Graph image: satori (markup → SVG) + resvg-wasm (SVG → PNG).
// Fonts and wasm are embedded as base64 (?base64, see vite.config.js) so this runs unchanged on Vercel and Cloudflare Workers.
import satori from 'satori';
import { initWasm, Resvg } from '@resvg/resvg-wasm';
import resvgWasm from '@resvg/resvg-wasm/index_bg.wasm?base64';
import poppinsBlack from './fonts/Poppins-Black.ttf?base64';
import poppinsSemiBold from './fonts/Poppins-SemiBold.ttf?base64';

const WIDTH = 1200;
const HEIGHT = 630;
const PAD_X = 80;
const PAD_TOP = 72;
const PAD_BOTTOM = 64;
const INNER = WIDTH - PAD_X * 2;

// Site tokens (DESIGN.md): zinc-950 background, Poppins 900 headlines, cyan-400 accent.
const BG = '#09090b';
const TEXT = '#ffffff';
const MUTED = '#a1a1aa';
const ACCENT = '#22d3ee';

function fromBase64(base64: string) {
	const bin = atob(base64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return bytes.buffer;
}

let ready: Promise<void> | null = null;
// initWasm throws if called twice (e.g. after a dev hot reload re-runs this module); that's fine.
const init = () =>
	(ready ??= initWasm(fromBase64(resvgWasm)).catch((e: Error) => {
		if (!e.message.includes('Already initialized')) throw e;
	}));

const fonts = [
	{ name: 'Poppins', data: fromBase64(poppinsBlack), weight: 900 as const, style: 'normal' as const },
	{ name: 'Poppins', data: fromBase64(poppinsSemiBold), weight: 600 as const, style: 'normal' as const }
];

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
	type,
	props: { style, children }
});

/** Long titles step down in size so they fit in four lines. */
const titleSize = (title: string) => (title.length > 90 ? 52 : title.length > 60 ? 60 : 72);

export async function renderOgImage({ title, label }: { title: string; label: string | null }) {
	await init();

	const tree = h(
		'div',
		{
			// satori adds padding on top of width/height, so size the box without it.
			width: INNER,
			height: HEIGHT - PAD_TOP - PAD_BOTTOM,
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'space-between',
			paddingTop: PAD_TOP,
			paddingBottom: PAD_BOTTOM,
			paddingLeft: PAD_X,
			paddingRight: PAD_X,
			backgroundColor: BG,
			fontFamily: 'Poppins'
		},
		[
			h('div', { display: 'flex', alignItems: 'center', gap: 16 }, [
				h('div', { width: 48, height: 6, backgroundColor: ACCENT, borderRadius: 3 }),
				h('div', { color: ACCENT, fontSize: 28, fontWeight: 600 }, label ?? 'Blog')
			]),
			h(
				'div',
				{
					display: 'flex',
					width: INNER,
					color: TEXT,
					fontSize: titleSize(title),
					fontWeight: 900,
					lineHeight: 1.1,
					letterSpacing: '-0.02em'
				},
				title
			),
			h('div', { display: 'flex', width: INNER, justifyContent: 'space-between', color: MUTED, fontSize: 28, fontWeight: 600 }, [
				h('div', { display: 'flex' }, 'Matías Hernández'),
				h('div', { display: 'flex' }, 'matiashernandez.dev')
			])
		]
	);

	// satori's types expect React elements; the plain object shape is what it reads.
	const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: WIDTH, height: HEIGHT, fonts });
	return new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();
}
