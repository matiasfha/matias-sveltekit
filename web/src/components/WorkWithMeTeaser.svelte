<script lang="ts">
	import { BOOKING_URL } from '$lib/site';
</script>

<section class="section">
	<div class="grid gap-8 md:grid-cols-12 md:items-center">
		<div class="space-y-4 md:col-span-8">
			<p class="eyebrow">Trabaja conmigo</p>
			<h2 class="section-title">¿Tu equipo ya usa agentes, pero sin proceso ni métricas?</h2>
			<p class="max-w-2xl text-zinc-600 dark:text-zinc-400">
				Reviso tu repositorio y tu forma de trabajar, y te entrego un plan de 6 semanas para que tu equipo
				entregue con agentes y lo pueda demostrar con números.
			</p>
		</div>
		<div class="flex flex-col gap-3 md:col-span-4 md:items-end">
			<a href={BOOKING_URL} class="btn-primary">Agenda una revisión gratuita</a>
			<a href="/trabaja-conmigo" class="text-sm font-semibold text-cyan-700 hover:text-cyan-500 dark:text-cyan-400">
				Cómo funciona →
			</a>
		</div>
	</div>
</section>
