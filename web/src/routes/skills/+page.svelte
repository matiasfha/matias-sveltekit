<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterForm from '$components/NewsletterForm.svelte';
	import { SKILLS_REPO_URL, SOCIAL } from '#lib/site.ts';
	import { page } from '$app/state';

	const skills = [
		{ name: 'setup-content-kit', text: 'Crea tu carpeta content-kit/: marca, reglas de escritura, idioma y proveedores.' },
		{ name: 'research', text: 'Busca y ordena ideas, con sus fuentes.' },
		{ name: 'article', text: 'Convierte una idea o tus notas en un artículo revisado, con un hilo opcional.' },
		{ name: 'carousel', text: 'Convierte una pieza en un carrusel con tu marca y su texto.' },
		{ name: 'short-video', text: 'De una idea a un video vertical: guion, tu aprobación, voz, escenas y subtítulos.' },
		{ name: 'publish', text: 'Revisa lo terminado y, con tu sí, lo programa (Buffer, Postiz) o lo exporta.' },
		{ name: 'results', text: 'Compara lo publicado y te dice qué repetir, qué dejar y qué probar.' }
	];

	const principles = [
		{ title: 'Tu estilo, no el mío', text: 'Marca, reglas de escritura e idioma viven en una carpeta tuya. Las skills no traen configuración personal.' },
		{ title: 'Tú apruebas', text: 'Las skills se detienen a pedir tu OK en las decisiones importantes. Solo publish envía algo, y solo lo que apruebas.' },
		{ title: 'Local por defecto', text: 'Los proveedores por defecto son gratuitos y corren en tu máquina. Los servicios en la nube son opcionales.' }
	];
</script>

<Seo
	title="Skills para agentes de IA: crea contenido con tu marca y tu voz"
	description="Skills open source en formato Agent Skills para Claude Code y otros agentes: investigar, escribir, crear carruseles y shorts, publicar y medir."
	canonical="https://matiashernandez.dev/skills"
/>

<section class="grid gap-10 py-12 md:grid-cols-12 md:items-center md:py-16">
	<div class="space-y-5 md:col-span-7">
		<p class="eyebrow">Open source · Formato Agent Skills</p>
		<h1 class="text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white md:text-5xl">
			Los flujos que uso para crear contenido, listos para tu agente
		</h1>
		<p class="text-lg text-zinc-600 dark:text-zinc-300">
			Un set de skills para investigar, escribir, convertir piezas en carruseles y shorts, publicar y medir. Tú pones
			el agente y el modelo; tu marca y tu voz quedan en una carpeta que es tuya.
		</p>
		<div class="flex flex-wrap items-center gap-4">
			<a href={SKILLS_REPO_URL} class="btn-primary" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>
			<a href="#instalar" class="link-quiet">Instalar en 30 segundos →</a>
		</div>
	</div>
	<pre class="code-surface md:col-span-5" aria-label="Instalación"><code><span class="text-zinc-400">$</span> npx skills@latest add matiasfha/skills
<span class="text-cyan-400">✓</span> 7 skills instaladas

<span class="text-zinc-400">› Haz un short desde esta URL</span></code></pre>
</section>

<section class="section">
	<h2 class="section-title">Qué incluye</h2>
	<div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each skills as skill}
			<div class="card">
				<h3 class="font-mono text-base font-bold text-zinc-900 dark:text-white">{skill.name}</h3>
				<p class="mt-2 text-zinc-600 dark:text-zinc-400">{skill.text}</p>
			</div>
		{/each}
	</div>
</section>

<section class="section">
	<h2 class="section-title">Cómo funcionan</h2>
	<div class="mt-10 grid gap-6 md:grid-cols-3">
		{#each principles as item}
			<div class="card">
				<h3 class="text-xl font-bold text-zinc-900 dark:text-white">{item.title}</h3>
				<p class="mt-2 text-zinc-600 dark:text-zinc-400">{item.text}</p>
			</div>
		{/each}
	</div>
</section>

<section id="instalar" class="section grid gap-10 md:grid-cols-2">
	<div class="space-y-3">
		<h2 class="section-title">Instalar</h2>
		<p class="text-zinc-600 dark:text-zinc-400">
			Con la CLI de skills (funciona con varios agentes), o como plugin de Claude Code. Usa una de las dos, no ambas.
			Después pídele a tu agente que ejecute <code class="font-mono text-sm">setup-content-kit</code>.
		</p>
	</div>
	<pre class="code-surface"><code><span class="text-zinc-400"># Cualquier agente</span>
npx skills@latest add matiasfha/skills

<span class="text-zinc-400"># Claude Code</span>
claude plugin marketplace add matiasfha/skills
claude plugin install content-machine@matiasfha-skills</code></pre>
</section>

<section class="section">
	<div class="card max-w-2xl space-y-3">
		<h2 class="text-2xl font-bold text-zinc-900 dark:text-white">Te aviso cuando agregue skills nuevas</h2>
		{#if page.data.newsletterEnabled}
			<p class="text-zinc-600 dark:text-zinc-400">
				Cada semana, una guía práctica sobre IA para developers, y un aviso cuando el repo crezca.
			</p>
			<NewsletterForm source="/skills" tag="skills">
				{#snippet done()}
					Listo, ya estás suscrito. Siguiente paso: instala las skills (arriba) y pídele a tu agente
					<code class="font-mono">setup-content-kit</code>. Después prueba con «Hazme un short de esta URL».
					Te escribo cuando haya skills nuevas.
				{/snippet}
			</NewsletterForm>
		{:else}
			<p class="text-zinc-600 dark:text-zinc-400">Sigue el repo en GitHub o sígueme en LinkedIn.</p>
			<a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" class="btn-secondary">Seguir en LinkedIn</a>
		{/if}
	</div>
</section>
