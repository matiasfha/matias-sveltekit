<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import { BOOKING_URL, CASE_STUDIES, CONTACT_EMAIL, CREDENTIALS } from '#lib/site.ts';
	import { PRODUCTS_LIVE } from '#lib/products.ts';

	const forWho = [
		'Equipos de cualquier tamaño que ya usan IA, pero cada persona a su manera',
		'Trabajan con git, revisión de código y CI, en cualquier lenguaje',
		'Quieren un flujo compartido y métricas, no solo más herramientas'
	];

	const notForWho = [
		'Proyectos sin control de versiones o hechos solo con herramientas no-code',
		'Quien busca que la IA reemplace al equipo en vez de potenciarlo',
		'Quien necesita resolver un bug puntual, no cambiar la forma de trabajar'
	];

	const steps = [
		{
			title: 'Revisión gratuita',
			meta: '30 minutos · sin costo',
			text: 'Conversamos sobre tu equipo, cómo usan hoy la IA y dónde se traba la entrega. Si no puedo ayudarte, te lo digo.'
		},
		{
			title: 'Diagnóstico de entrega con IA',
			meta: 'Desde CLP 400.000 · 1–2 semanas',
			text: 'Trabajo 2 horas con tu equipo, reviso su repositorio y su flujo de trabajo, y te entrego un informe escrito con un plan de 6 semanas.'
		},
		{
			title: 'Implementación',
			meta: 'Según el plan',
			text: 'Si quieres, ejecutamos el plan juntos: un taller práctico sobre tu propio código o un programa de 6 semanas con métricas de antes y después.'
		}
	];

	const diagnosis = [
		'Sesión de 2 horas con el equipo',
		'Revisión del repositorio, CI y forma de trabajo',
		'Qué tareas conviene delegar a agentes y cuáles no',
		'Riesgos: seguridad, calidad, revisión de código',
		'Métricas base para medir el antes y el después',
		'Informe escrito con un plan de 6 semanas'
	];

	const faq = [
		{
			q: '¿Con qué herramientas trabajas?',
			a: 'Principalmente Claude Code, pero el proceso (flujos, revisión, evals y guardrails en CI) aplica a cualquier agente.'
		},
		{
			q: '¿Para qué tamaño de equipo?',
			a: 'Cualquiera: desde equipos pequeños hasta empresas con cientos de desarrolladores. El diagnóstico se ajusta a su tamaño.'
		},
		{
			q: '¿Es remoto?',
			a: 'Sí. Trabajo desde Chile con equipos de toda LatAm, en español.'
		},
		{
			q: '¿Qué pasa con nuestro código?',
			a: 'Trabajo dentro de las reglas de acceso de tu empresa. Podemos firmar un NDA antes de revisar el repositorio.'
		}
	];
</script>

<Seo
	title="Trabaja conmigo — Equipos que entregan con agentes"
	description="Diagnóstico, talleres y acompañamiento para que tu equipo de software trabaje con agentes de IA con proceso y métricas."
	canonical="https://matiashernandez.dev/trabaja-conmigo"
/>

<section class="max-w-3xl py-12 md:py-16">
	<h1 class="text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white md:text-5xl">
		Tu equipo entregando con agentes, con métricas que lo demuestren.
	</h1>
	<p class="mt-5 text-lg text-zinc-600 dark:text-zinc-300">
		La mayoría de los equipos ya usa IA, pero cada persona a su manera: sin flujo compartido, sin revisión
		clara y sin forma de saber si de verdad entregan más. Te ayudo a convertir eso en un proceso.
	</p>
	<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
		<a href={BOOKING_URL} class="btn-primary">Agenda una revisión gratuita</a>
		<a href="#como-funciona" class="link-quiet">Cómo funciona</a>
	</div>
</section>

{#if PRODUCTS_LIVE}
<section class="section">
	<h2 class="section-title">Para tu equipo</h2>
	<div class="mt-8 grid gap-6 md:grid-cols-2">
		<div class="card space-y-3">
			<h3 class="text-lg font-bold text-zinc-900 dark:text-white">Licencias del curso y la cohorte</h3>
			<p class="text-zinc-600 dark:text-zinc-400">
				Para más de 5 personas, armo un precio por equipo y, si quieren, una sesión sobre su propio código.
			</p>
			<a href="mailto:{CONTACT_EMAIL}?subject={encodeURIComponent('Licencias para mi equipo')}" class="link-quiet">Escríbeme →</a>
		</div>
		<div class="card space-y-3">
			<h3 class="text-lg font-bold text-zinc-900 dark:text-white">Acompañamiento con tu equipo</h3>
			<p class="text-zinc-600 dark:text-zinc-400">
				Si necesitas cambiar cómo trabaja el equipo completo, empezamos por una revisión gratuita y un diagnóstico.
			</p>
			<a href="#como-funciona" class="link-quiet">Cómo funciona ↓</a>
		</div>
	</div>
	<p class="mt-4 text-sm text-zinc-600 dark:text-zinc-400"><a href="/cursos" class="underline">Ver cursos y talleres</a></p>
</section>
{/if}

<section id="como-funciona" class="section">
	<h2 class="section-title">Cómo funciona</h2>
	<ol class="mt-10 grid gap-6 md:grid-cols-3">
		{#each steps as step, i}
			<li class="card">
				<p class="text-sm font-semibold text-zinc-600 dark:text-zinc-400">Paso {i + 1}</p>
				<h3 class="mt-3 text-xl font-bold text-zinc-900 dark:text-white">{step.title}</h3>
				<p class="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">{step.meta}</p>
				<p class="mt-3 text-zinc-600 dark:text-zinc-400">{step.text}</p>
			</li>
		{/each}
	</ol>
</section>

<section class="section">
	<h2 class="section-title">Para quién es</h2>
	<div class="mt-8 grid gap-10 md:grid-cols-2">
		<div>
			<h3 class="text-lg font-bold text-zinc-900 dark:text-white">Es para ti si…</h3>
			<ul class="mt-4 space-y-3">
				{#each forWho as item}
					<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
						<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>
						{item}
					</li>
				{/each}
			</ul>
		</div>
		<div>
			<h3 class="text-lg font-bold text-zinc-900 dark:text-white">No es para ti si…</h3>
			<ul class="mt-4 space-y-3">
				{#each notForWho as item}
					<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
						<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" aria-hidden="true"></span>
						{item}
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<section class="section grid gap-10 md:grid-cols-2">
	<div class="space-y-3">
		<h2 class="section-title">Qué incluye el diagnóstico</h2>
		<p class="text-zinc-600 dark:text-zinc-400">
			Es el punto de partida. Al final sabes dónde está tu equipo, qué cambiar primero y cómo medirlo.
		</p>
	</div>
	<ul class="space-y-3">
		{#each diagnosis as item}
			<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
				<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>
				{item}
			</li>
		{/each}
	</ul>
</section>

{#if CASE_STUDIES.length > 0}
	<section class="section">
		<h2 class="section-title">Casos</h2>
		<div class="mt-8 grid gap-6 md:grid-cols-2">
			{#each CASE_STUDIES as study}
				<article class="card">
					<h3 class="text-xl font-bold text-zinc-900 dark:text-white">{study.client}</h3>
					<p class="mt-3 text-zinc-600 dark:text-zinc-400">{study.summary}</p>
					<p class="mt-3 font-semibold text-zinc-900 dark:text-white">{study.result}</p>
					{#if study.href}
						<a href={study.href} class="link-quiet mt-4 inline-block">Leer el caso →</a>
					{/if}
				</article>
			{/each}
		</div>
	</section>
{/if}

<section class="section grid gap-10 md:grid-cols-2">
	<div class="space-y-3">
		<h2 class="section-title">Quién soy</h2>
		<p class="text-zinc-600 dark:text-zinc-400">
			Soy Matías Hernández. Llevo casi dos décadas construyendo software en producción y enseñando a otros
			desarrolladores en cursos, artículos y podcasts.
		</p>
		<a href="/sobre-mi" class="link-quiet">Más sobre mí →</a>
	</div>
	<ul class="space-y-3">
		{#each CREDENTIALS as item}
			<li class="flex gap-3 text-zinc-700 dark:text-zinc-300">
				<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true"></span>
				{item}
			</li>
		{/each}
	</ul>
</section>

<section class="section">
	<h2 class="section-title">Preguntas frecuentes</h2>
	<div class="mt-8 divide-y divide-zinc-200 dark:divide-zinc-800">
		{#each faq as item}
			<details class="group py-4">
				<summary class="cursor-pointer list-none font-semibold text-zinc-900 dark:text-white">
					{item.q}
				</summary>
				<p class="mt-2 text-zinc-600 dark:text-zinc-400">{item.a}</p>
			</details>
		{/each}
	</div>
</section>

<section class="section text-center">
	<h2 class="section-title">Empecemos por una conversación</h2>
	<p class="mx-auto mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
		30 minutos, sin costo y sin compromiso.
	</p>
	<div class="mt-6 flex flex-col items-center gap-3">
		<a href={BOOKING_URL} class="btn-primary">Agenda una revisión gratuita</a>
		<a href="mailto:{CONTACT_EMAIL}" class="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 hover:underline dark:hover:text-white">o escríbeme a {CONTACT_EMAIL}</a>
	</div>
</section>
