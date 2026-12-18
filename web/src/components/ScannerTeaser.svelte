<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
</script>

<section class="section">
	<div class="card grid gap-8 md:grid-cols-2 md:items-center md:p-10">
		<div class="space-y-4">
			<p class="eyebrow">Herramienta gratuita · Marzo 2027</p>
			<h2 class="section-title">Escáner Ley 21.719</h2>
			<p class="text-zinc-600 dark:text-zinc-400">
				Una CLI local que lee tu código y te muestra qué datos personales guardas, a qué servicios externos los
				envías y si salen de Chile. Tu código nunca sale de tu máquina.
			</p>
			<a href="/escaner-ley-21719" class="btn-secondary">
				Ver el escáner
				<ArrowRight class="h-4 w-4" aria-hidden="true" />
			</a>
		</div>
		<pre class="code-surface" aria-label="Ejemplo de salida del escáner"><code><span class="text-zinc-400">$</span> npx datamap-cl scan
<span class="text-cyan-400">✓</span> 14 campos con datos personales
<span class="text-cyan-400">✓</span> 3 datos sensibles (salud, RUT)
<span class="text-amber-400">!</span> 2 servicios fuera de Chile
<span class="text-zinc-400">→ reporte.md generado</span></code></pre>
	</div>
	<p class="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Ejemplo ilustrativo. No es asesoría legal.</p>
</section>
