<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import NewsletterForm from '$components/NewsletterForm.svelte';
	import { SCANNER_REPO_URL, SOCIAL } from '$lib/site';
	import { page } from '$app/state';

	const finds = [
		{
			title: 'Datos personales y sensibles',
			text: 'Qué campos de tu esquema guardan datos personales (nombre, RUT, correo) y cuáles son sensibles (salud, biometría).'
		},
		{
			title: 'Servicios externos',
			text: 'Qué dependencias y servicios reciben datos: analítica, correo, pagos, monitoreo.'
		},
		{
			title: 'Transferencias fuera de Chile',
			text: 'Qué datos podrían estar saliendo del país, para que los revises con tu equipo legal.'
		}
	];
</script>

<Seo
	title="Escáner Ley 21.719 — Mapa de datos personales para tu código"
	description="CLI local y gratuita que lee tu código y reporta qué datos personales guardas, a qué servicios los envías y si salen de Chile."
	canonical="https://matiashernandez.dev/escaner-ley-21719"
/>

<section class="grid gap-10 py-12 md:grid-cols-12 md:items-center md:py-16">
	<div class="space-y-5 md:col-span-7">
		<p class="eyebrow">Herramienta gratuita y open source · Marzo 2027</p>
		<h1 class="text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-white md:text-5xl">
			¿Qué datos personales guarda tu código?
		</h1>
		<p class="text-lg text-zinc-600 dark:text-zinc-300">
			La Ley 21.719 de protección de datos personales rige desde el 15 de octubre de 2027. Este escáner lee tu
			código y te da un primer mapa de los datos que manejas, sin que tu código salga de tu máquina.
		</p>
		{#if SCANNER_REPO_URL}
			<a href={SCANNER_REPO_URL} class="btn-primary">Ver en GitHub</a>
		{:else}
			<div class="max-w-xl space-y-2">
				{#if page.data.newsletterEnabled}
					<p class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
						Se lanza en marzo. Suscríbete y te aviso el día del lanzamiento.
					</p>
					<NewsletterForm source="/escaner-ley-21719" buttonLabel="Avísame" />
				{:else}
					<p class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
						Se lanza en marzo. Sígueme en LinkedIn para enterarte del lanzamiento.
					</p>
					<a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" class="btn-secondary">Seguir en LinkedIn</a>
				{/if}
			</div>
		{/if}
	</div>
	<pre class="overflow-x-auto rounded-xl bg-zinc-950 p-5 font-mono text-sm leading-relaxed text-zinc-300 md:col-span-5"><code><span class="text-zinc-500">$</span> npx datamap-cl scan
<span class="text-cyan-400">✓</span> prisma/schema.prisma
<span class="text-cyan-400">✓</span> migrations/ (12)
<span class="text-cyan-400">✓</span> package.json

14 campos con datos personales
 3 datos sensibles
 2 servicios fuera de Chile

<span class="text-zinc-500">→ reporte.md generado</span></code></pre>
</section>

<section class="section">
	<h2 class="section-title">Qué encuentra</h2>
	<div class="mt-10 grid gap-6 md:grid-cols-3">
		{#each finds as item}
			<div class="card">
				<h3 class="text-xl font-bold text-zinc-900 dark:text-white">{item.title}</h3>
				<p class="mt-2 text-zinc-600 dark:text-zinc-400">{item.text}</p>
			</div>
		{/each}
	</div>
</section>

<section class="section grid gap-10 md:grid-cols-2">
	<div class="space-y-3">
		<h2 class="section-title">Primera versión</h2>
		<p class="text-zinc-600 dark:text-zinc-400">
			Lee esquemas de Prisma, migraciones SQL y <code class="font-mono text-sm">package.json</code>, y genera un
			reporte en español. Más adelante: Drizzle, TypeORM, regiones de Terraform y un borrador del registro de
			actividades de tratamiento.
		</p>
	</div>
	<div class="card space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
		<p class="font-semibold text-zinc-900 dark:text-white">No es asesoría legal</p>
		<p>
			El escáner es un punto de partida técnico para conversar con tu equipo legal. No reemplaza una evaluación de
			cumplimiento.
		</p>
	</div>
</section>
