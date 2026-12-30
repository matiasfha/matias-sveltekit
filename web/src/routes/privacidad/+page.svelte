<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import { CONTACT_EMAIL } from '#lib/site.ts';

	const updated = '24 de diciembre de 2026';
</script>

<Seo
	title="Privacidad | Matías Hernández"
	description="Qué datos recojo en matiashernandez.dev, para qué, con qué proveedores y cómo pedir que los borre."
	canonical="https://matiashernandez.dev/privacidad"
/>

<article class="prose prose-zinc max-w-3xl py-12 dark:prose-invert md:py-16">
	<h1>Privacidad</h1>
	<p class="lead">
		Este sitio recoge lo mínimo. No hay cookies de seguimiento ni publicidad, y no vendo ni comparto tus datos.
	</p>

	<h2>Qué recojo y para qué</h2>
	<ul>
		<li>
			<strong>Tu correo, si te suscribes.</strong> Lo uso solo para enviarte el newsletter. Junto al correo se
			guarda desde qué página te suscribiste, para saber qué formulario funciona.
		</li>
		<li>
			<strong>Visitas, sin cookies.</strong> Cuento páginas vistas, de dónde llegas y desde qué tipo de
			dispositivo, de forma agregada. No se guarda tu IP ni se te identifica.
		</li>
		<li>
			<strong>Errores.</strong> Si una página falla, se registra el error (navegador, página, mensaje técnico)
			para poder arreglarlo.
		</li>
		<li>
			<strong>Preferencias.</strong> Una cookie <code>lang</code> recuerda tu idioma y tu navegador guarda si
			prefieres modo claro u oscuro. No salen de tu equipo para otro fin.
		</li>
		<li>
			<strong>Si me escribes,</strong> tu correo y lo que me cuentes quedan en mi bandeja de entrada.
		</li>
	</ul>

	<h2>Proveedores</h2>
	<ul>
		<li><strong>Kit</strong> (ConvertKit): guarda la lista de suscriptores y envía el newsletter.</li>
		<li>
			<strong>Umami</strong>: analítica sin cookies, instalada en mi propia cuenta de Vercel. Las visitas pasan por
			este dominio; tu IP se usa solo para contar visitantes y país, y no se guarda.
		</li>
		<li><strong>Cal.com</strong>: si agendas una revisión, guarda tu nombre, correo y lo que respondas en el formulario.</li>
		<li><strong>Sentry</strong>: registro de errores.</li>
		<li><strong>Vercel</strong>: aloja el sitio; como todo servidor, registra peticiones por un tiempo corto.</li>
		<li>
			<strong>YouTube</strong>: los videos se cargan desde <code>youtube-nocookie.com</code>; al reproducir uno,
			aplica la política de Google.
		</li>
	</ul>

	<h2>Darte de baja o pedir que borre tus datos</h2>
	<p>
		Cada correo del newsletter tiene un enlace para darte de baja con un clic. Para ver, corregir o borrar tus
		datos, escríbeme a <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a> y lo hago en un plazo de 30 días.
		Estos derechos están en la Ley 21.719 de protección de datos personales de Chile.
	</p>

	<p class="text-sm">Última actualización: {updated}.</p>
</article>
