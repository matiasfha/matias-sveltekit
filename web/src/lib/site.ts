// Single place for contact details and links used across the site.

export const CONTACT_EMAIL = 'hola@matiashernandez.dev';

// Free 30-minute review on Cal.com. The email stays visible on /trabaja-conmigo as a fallback.
export const BOOKING_URL = 'https://cal.com/matiasfh/consultoria';

// Public skills repo (Agent Skills format; Claude Code plugin content-machine).
export const SKILLS_REPO_URL = 'https://github.com/matiasfha/skills';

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
	'Equipos en EE.UU.: Mozio, Modus Create, Lumenalta, Gun.io y WillDom',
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

// Promo shown at the end of each article. Edit or add entries, then pick which one each theme shows.
export type ArticlePromo = { title: string; text: string; href: string; label: string };
export const ARTICLE_PROMOS = {
	consulting: {
		title: '¿Tu equipo quiere trabajar así?',
		text: 'Diagnóstico y acompañamiento para que tu equipo entregue con agentes, con proceso y métricas.',
		href: '/trabaja-conmigo',
		label: 'Cómo trabajo con equipos'
	},
	scanner: {
		title: 'Escáner Ley 21.719',
		text: 'Una CLI local que te muestra qué datos personales guarda tu código y a dónde los envía.',
		href: '/escaner-ley-21719',
		label: 'Ver el escáner'
	},
	skills: {
		title: 'Skills para agentes',
		text: 'Skills open source para Claude Code y otros agentes: investigar, escribir, publicar y medir con tu voz.',
		href: '/skills',
		label: 'Ver las skills'
	}
} satisfies Record<string, ArticlePromo>;
export type ArticlePromoId = keyof typeof ARTICLE_PROMOS;

// Which promo each theme shows; posts with no theme use `default`. null hides the promo.
export const ARTICLE_PROMO_BY_THEME: Record<ThemeSlug | 'default', ArticlePromoId | null> = {
	'ai-native': 'consulting',
	fundamentos: 'skills',
	'en-publico': 'scanner',
	default: null
};

export const articlePromo = (theme: string | null | undefined): ArticlePromo | null => {
	const id = ARTICLE_PROMO_BY_THEME[(theme ?? 'default') as ThemeSlug] ?? ARTICLE_PROMO_BY_THEME.default;
	return id ? ARTICLE_PROMOS[id] : null;
};
