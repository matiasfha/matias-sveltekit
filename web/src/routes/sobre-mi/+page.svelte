<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterBox from '$components/NewsletterBox.svelte';
	import { page } from '$app/state';
	import { PODCAST_URL, SOCIAL } from '#lib/site.ts';

	// Copy: site improvement plan "Sobre mí" + "Ready-to-use copy" (2026-12-18). Roles to confirm: issue 11.
	const experience = [
		{ company: 'Mozio', role: 'lideré equipos de desarrollo.' },
		{ company: 'Modus Create', role: 'lideré equipos de desarrollo.' },
		{ company: 'Lumenalta (antes Clevertech)', role: 'lideré un sub-equipo.' },
		{ company: 'Gun.io', role: 'desarrollo de software para clientes en EE.UU.' },
		{ company: 'WillDom', role: 'desarrollo de software para clientes en EE.UU.' },
		{ company: 'Toptal', role: 'proyectos para distintos clientes.' },
		{ company: 'Flexiana', role: 'proyectos para distintos clientes.' },
		{ company: 'g2i', role: 'proyectos para distintos clientes.' }
	];
	const teaching = [
		{ label: 'Instructor en egghead.io', href: 'https://egghead.io/instructors/matias-francisco-hernandez-arellano' },
		{ label: 'Autor en Escuela Frontend', href: 'https://www.escuelafrontend.com' },
		{ label: 'Creador del podcast Café con Tech', href: PODCAST_URL }
	];
	const teachingMore = [
		{ label: 'Autor en freeCodeCamp, en español e inglés', href: 'https://www.freecodecamp.org/espanol/news/author/matias-hernandez/' }
	];
</script>

<Seo
	title="Sobre Matías Hernández, ingeniero de software"
	description="Soy Matías Hernández, ingeniero de software chileno. Casi dos décadas en software de producción; hoy enseño a developers a trabajar con agentes de IA."
	canonical="https://matiashernandez.dev/sobre-mi"
/>

<section class="grid gap-10 py-12 md:grid-cols-12 md:items-center md:py-16">
	<div class="space-y-5 md:col-span-7">
		<h1 class="text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white md:text-5xl">
			Hola, soy Matías.
		</h1>
		<p class="text-lg text-zinc-600 dark:text-zinc-300">
			Ingeniero de software chileno. Ayudo a developers en LatAm a trabajar con IA como ingenieros, no como usuarios de
			chat.
		</p>
	</div>
	<div class="flex justify-center md:col-span-5">
		<img
			src="https://res.cloudinary.com/matiasfha/image/fetch/f_auto,q_auto,c_scale,w_640/https://matiashernandez.dev/me-optimized.png"
			alt="Retrato de Matías Hernández"
			width="320"
			height="320"
			class="h-64 w-64 rounded-3xl border border-zinc-200 object-cover object-top dark:border-zinc-800 sm:h-80 sm:w-80"
		/>
	</div>
</section>

<div class="prose prose-zinc max-w-[70ch] dark:prose-invert">
	<p>
		Crecí en una pequeña ciudad de la costa del Maule. Estudié Ingeniería Civil Informática y mi primer trabajo real
		fue en una startup de unos compañeros, creando software de visión computacional. Hoy vivo en Talca con mi esposa
		y nuestros dos hijos.
	</p>

	<h2>Experiencia</h2>
	<p>
		Llevo casi dos décadas construyendo software en producción, la mayor parte en equipos remotos de empresas de
		Estados Unidos. He sido desarrollador, arquitecto de software y líder técnico.
	</p>
	<ul>
		{#each experience as item}
			<li><strong>{item.company}:</strong> {item.role}</li>
		{/each}
	</ul>
	<p>
		Ese recorrido, de escribir código a diseñar arquitecturas y guiar equipos, es lo que hoy enseño: cómo trabajar con
		agentes de IA en código real, como developer y como equipo.
	</p>

	<h2>Por qué IA, y por qué ahora</h2>
	<p>
		Los agentes ya escriben buena parte del código. Lo que no cambió es lo que hace que ese código funcione en
		producción: entender el problema, revisar, testear y saber cuándo algo está mal. Quiero que más developers en
		español aprendan a usar estas herramientas con ese criterio, no a ciegas.
	</p>

	<h2>Enseñanza</h2>
	<ul>
		{#each [...teaching, ...teachingMore] as item}
			<li><a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a></li>
		{/each}
	</ul>

	<h2>Lo que estoy construyendo</h2>
	<ul>
		<li><a href="/escaner-ley-21719">Escáner Ley 21.719</a>: una herramienta gratuita y open source para saber qué datos personales guarda tu código.</li>
		<li><a href="/blog">El blog</a> y <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>: una guía práctica por semana.</li>
		<li><a href="/cursos">Cursos</a> que publiqué en egghead.io y otras plataformas.</li>
	</ul>

</div>

{#if page.data.newsletterEnabled}
	<section class="section"><NewsletterBox tag="about" /></section>
{/if}

<section class="section">
	<p class="text-zinc-600 dark:text-zinc-400">
		¿Buscas ayuda para tu equipo?
		<a href="/trabaja-conmigo" class="font-semibold text-zinc-900 underline-offset-2 hover:underline dark:text-white">Trabaja conmigo →</a>
	</p>
</section>
