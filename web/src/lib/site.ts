// Single place for contact details and links used across the site.

export const CONTACT_EMAIL = 'hola@matiashernandez.dev';

// TODO: replace with the real booking link (Cal.com, SavvyCal…) for the free 30-minute review.
export const BOOKING_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Revisión gratuita de 30 minutos')}`;

// Set once the scanner repo is public (planned for March 2027).
export const SCANNER_REPO_URL: string | null = null;

export const SOCIAL = {
	github: 'https://github.com/matiasfha',
	linkedin: 'https://linkedin.com/in/matiasfha',
	x: 'https://x.com/matiasfha',
	youtube: 'https://youtube.com/@matiasfha'
};

// Café con Tech is archived (no new episodes) and cafecon.tech was lost; episodes stay on Spotify.
export const PODCAST_URL = 'https://podcasters.spotify.com/pod/show/cafecontech';

// Home hero strip + "Quién soy" on /trabaja-conmigo. Copy from the site improvement plan (2026-12-18).
export const CREDENTIALS = [
	'Casi dos décadas en software de producción',
	'Equipos en EE.UU.: Mozio, Modus Create, Clevertech, Gun.io y WillDom',
	'Lideré equipos en Mozio y Modus Create',
	'Instructor en egghead.io · Creador de Café con Tech'
];

// Numbers for the home stats block; null hides the stat.
// Checked 2026-12-18: egghead API (published_lessons) and the Café con Tech RSS feed (items).
export const STATS = {
	eggheadLessons: 62 as number | null,
	podcastEpisodes: 72 as number | null
};

// Case studies for /trabaja-conmigo. The section stays hidden while this is empty.
export type CaseStudy = { client: string; summary: string; result: string; href?: string };
export const CASE_STUDIES: CaseStudy[] = [];

// The three themes the blog is organised around (home section, /blog filters, post badge).
export const THEMES = [
	{
		slug: 'ai-native',
		title: 'AI-native en producción',
		text: 'Cómo trabajar con agentes en código real: flujos, CLAUDE.md, revisión, testing, evals y guardrails en CI.'
	},
	{
		slug: 'fundamentos',
		title: 'Fundamentos que importan más con IA',
		text: 'React, TypeScript y arquitectura. Si un agente escribe el código, tú tienes que saber revisarlo.'
	},
	{
		slug: 'en-publico',
		title: 'Construyendo en público',
		text: 'El negocio, las herramientas y los errores, contados mientras pasan.'
	}
] as const;

export type ThemeSlug = (typeof THEMES)[number]['slug'];

export const themeTitle = (slug: string | null | undefined) =>
	THEMES.find((t) => t.slug === slug)?.title ?? null;
