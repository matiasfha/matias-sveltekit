<script lang="ts">
	import { PRODUCTS_LIVE } from '#lib/products.ts';
</script>

<!-- Consulting is inbound only: one quiet line on the home, never the main action. -->
<section class="section">
	<p class="text-zinc-600 dark:text-zinc-400">
		<strong class="text-zinc-900 dark:text-white">¿Tu equipo?</strong>
		{PRODUCTS_LIVE ? 'Licencias para equipos y acompañamiento' : 'Acompañamiento'} para trabajar con agentes con proceso y
		métricas.
		<a href="/trabaja-conmigo" class="font-semibold text-zinc-900 underline-offset-2 hover:underline dark:text-white">Trabaja conmigo →</a>
	</p>
</section>
