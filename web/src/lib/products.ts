// Products for "Cursos y talleres". Copy from the site improvement plan and business plan (2026-12).
// A product with a checkoutUrl shows a buy button; without one it is in waitlist mode.
// Checkout runs on a merchant of record (Lemon Squeezy, Gumroad or Hotmart, not chosen yet): paste its URL here.
import type { SignupTag } from './newsletter';

/**
 * Off until the first product is ready to sell: hides product pages, the home product block,
 * team licenses and /gracias. /cursos then shows past courses plus one "Próximamente" waitlist.
 */
export const PRODUCTS_LIVE = false;

export type Product = {
	slug: string;
	name: string;
	/** One line: what you'll be able to do. */
	outcome: string;
	format: string;
	/** Expected launch month, shown in waitlist mode. */
	expected: string;
	priceUsd: number;
	/** Team purchase (more than 5 seats) goes through Trabaja conmigo. */
	teamOption: boolean;
	checkoutUrl: string | null;
	waitlistTag: SignupTag;
	youWill: string[];
	includes: string[];
	forWho: string[];
	notForWho: string[];
	faq: { q: string; a: string }[];
};

const commonFaq = [
	{
		q: '¿En qué idioma está?',
		a: 'En español, pensado para developers en LatAm.'
	},
	{
		q: '¿Sirve si no uso Claude Code?',
		a: 'Uso Claude Code en los ejemplos, pero las ideas (contexto, revisión, evals y guardrails) aplican a cualquier agente.'
	}
];

export const PRODUCTS: Product[] = [
	{
		slug: 'kit-context-engineering',
		name: 'Kit de context engineering',
		outcome: 'Dale a tu agente el contexto correcto desde el primer día.',
		format: 'Plantillas descargables',
		expected: 'Enero 2027',
		priceUsd: 19,
		teamOption: false,
		checkoutUrl: null,
		waitlistTag: 'kit-waitlist',
		youWill: [
			'Escribir un CLAUDE.md que el agente de verdad sigue',
			'Pedir tareas con el contexto y los límites que el agente necesita',
			'Revisar el código del agente con criterios claros, no a ojo'
		],
		includes: [
			'Plantilla inicial de CLAUDE.md, comentada',
			'Plantilla para pedir tareas al agente',
			'Checklist de revisión para código escrito por agentes'
		],
		forWho: [
			'Developers que ya usan un agente y quieren resultados más consistentes',
			'Quien quiere un punto de partida probado en vez de empezar de cero'
		],
		notForWho: ['Quien busca una introducción a la programación', 'Quien solo usa IA como chat'],
		faq: commonFaq
	},
	{
		slug: 'taller-agentes-en-produccion',
		name: 'Taller en vivo: agentes en producción',
		outcome: 'Tres horas para llevar tu flujo con agentes de experimento a código de producción.',
		format: 'Taller en vivo de 3 horas, online',
		expected: 'Mayo 2027',
		priceUsd: 49,
		teamOption: true,
		checkoutUrl: null,
		waitlistTag: 'workshop-waitlist',
		youWill: [
			'Armar un flujo de trabajo con agentes que puedes repetir',
			'Revisar y testear lo que el agente entrega antes de mezclarlo',
			'Poner guardrails en CI para que los errores no lleguen a producción'
		],
		includes: ['3 horas en vivo con preguntas', 'Ejercicios sobre un repositorio real', 'La grabación del taller'],
		forWho: ['Developers que usan agentes en su trabajo diario', 'Equipos que quieren un flujo común'],
		notForWho: ['Quien nunca ha usado un agente de código'],
		faq: commonFaq
	},
	{
		slug: 'curso-agentes-en-produccion',
		name: 'Curso a tu ritmo: agentes en producción',
		outcome: 'El taller, grabado y ordenado, para hacerlo cuando quieras.',
		format: 'Curso en video a tu ritmo',
		expected: 'Junio 2027',
		priceUsd: 79,
		teamOption: true,
		checkoutUrl: null,
		waitlistTag: 'course-waitlist',
		youWill: [
			'Armar un flujo de trabajo con agentes que puedes repetir',
			'Revisar y testear lo que el agente entrega',
			'Poner guardrails en CI'
		],
		includes: ['Lecciones en video', 'Repositorio de ejercicios', 'Actualizaciones del curso'],
		forWho: ['Developers que prefieren aprender a su ritmo', 'Equipos que quieren un material común'],
		notForWho: ['Quien nunca ha usado un agente de código'],
		faq: commonFaq
	},
	{
		slug: 'cohorte-agentes-en-produccion',
		name: 'Cohorte en vivo de 4 semanas',
		outcome: 'Cuatro semanas aplicando agentes en tu propio código, con acompañamiento.',
		format: '4 semanas en vivo, en grupo',
		expected: 'Octubre 2027',
		priceUsd: 249,
		teamOption: true,
		checkoutUrl: null,
		waitlistTag: 'cohort-waitlist',
		youWill: [
			'Aplicar un flujo con agentes en tu propio proyecto',
			'Medir si de verdad entregas más y mejor',
			'Resolver con el grupo los problemas reales que aparecen'
		],
		includes: ['Sesiones semanales en vivo', 'Revisión de tu trabajo', 'Comunidad del grupo'],
		forWho: ['Developers que quieren cambiar su forma de trabajar, no solo ver un curso'],
		notForWho: ['Quien no puede dedicar unas horas a la semana durante un mes'],
		faq: commonFaq
	}
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug) ?? null;

/** The product to feature on the home and at the end of posts: the first one on sale, else the first one. */
export const currentProduct = () => PRODUCTS.find((p) => p.checkoutUrl) ?? PRODUCTS[0];
